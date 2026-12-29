`enum Dept { ICU, WARD, OPD }`, record `Order(int patient, Dept dept, int[] doses)` aur class `Pharmacy` likho, jo dawai orders queue karti hai.

Order **bad** hai agar `patient < 1`, dose na ho, koi dose `1..500` se bahar ho, ya doses ka total department limit se upar ho: `ICU` 1000, `WARD` 600, `OPD` 300. Bad order par record `IllegalArgumentException` throw karta hai. Banne ke baad bahar se koi order na badal sake, na diye gaye array se, na `doses()` se.

- `String submit(int patient, Dept dept, int[] doses)`: bad par `BAD`; same patient, department aur usi sequence mein same doses wala order abhi wait kare to `DUP`; warna queue mein aur `OK`.
- `Order peek()`: agla order, ya `null`. Saare `ICU`, saare `WARD` se pehle, aur wo saare `OPD` se pehle; department ke andar pehle aaya pehle.
- `Order serve()`: `peek` jaisa, par order queue se nikal jaata hai aur dobara submit ho sakta hai.

`main` likha hua hai; wo bheji aur mili arrays ko dobara use aur overwrite karta hai.
