Ek hospital pharmacy dawa ke orders leti hai. Order mein patient number, department aur doses ki list hoti hai.

**Enum `Dept { ICU, WARD, OPD }`, record `Order(int patient, Dept dept, int[] doses)` aur class `Pharmacy` likho.**

Order **bad** hai agar `patient < 1`, ya koi dose nahi, ya koi dose `1..500` ke bahar, ya doses ka total department ki limit se upar: `ICU` 1000, `WARD` 600, `OPD` 300. Record bad order ko `IllegalArgumentException` phenk kar refuse karta hai. Order banne ke baad bahar ka koi use badal na sake, na diye hue array se, na `doses()` se.

`Pharmacy` mein:

- `String submit(int patient, Dept dept, int[] doses)`: bad order ke liye `BAD`; same patient, department aur same sequence mein same doses wala order abhi wait kar raha ho to `DUP`; warna order queue mein lagta hai aur `OK` aata hai.
- `Order peek()`: agla serve hone wala order, ya `null`. Saare `ICU` orders saare `WARD` orders se pehle, aur wo saare `OPD` se pehle. Ek department ke andar pehle aao, pehle pao.
- `Order serve()`: `peek` jaisa, par order queue se nikal jaata hai. Phir wahi order dobara submit ho sakta hai.

`main` likha hua hai. Wo diye aur liye hue arrays ko dobara use karke unpar likhta hai.
