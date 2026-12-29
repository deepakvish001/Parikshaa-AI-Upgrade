**`sort_rows(levels, rows)` likho**: tay karo ki enrolment sheet ki kaunsi rows load hoti hain, kaunsi rukti hain, aur school ko kya batana hai.

Kuch bachche sirf isliye load nahi hue ki phone number nahi tha, aur ek pahaadi gaon mein phone hain hi nahi. Ab har code ka level education officer khud tay karti hain.

`levels` har code ko `error`, `warning` ya `off` deta hai. `rows` dicts ki list hai:

- `row`: sheet ka row number;
- `found`: is row mein mile codes, sab alag;
- `agreed`: wo codes jinke liye school ne likha "haan, ye sahi hai".

Niyam:

1. `error` row ko rokta hai. School use maan kar hata **nahi** sakta.
2. `warning` row ko kabhi nahi rokti. Uska code `agreed` mein ho to use dobara nahi batate.
3. Jo code `off` hai, use kabhi nahi batate aur wo kuch nahi rokta.
4. Jo code **`levels` mein nahi hai**, wo naya hai. Use `error` maano.

**Teen lists wala dict return karo**:

- `loaded`: un rows ke number jo ruki nahi, diye gaye kram mein;
- `stopped`: ruki hui rows ke number, diye gaye kram mein;
- `messages`: jo kuch batana hai uska ek `[row, level, code]`, row by row. Row mein pehle saare errors, phir warnings, har group `found` ke kram mein. Ruki hui row apni warnings bhi batati hai.
