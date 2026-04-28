import { Injectable } from '@nestjs/common';

@Injectable()
export class ConversorService {
    //Comprimento
    metrosParaKm(valor:number){
     return valor/1000;
    }
}
