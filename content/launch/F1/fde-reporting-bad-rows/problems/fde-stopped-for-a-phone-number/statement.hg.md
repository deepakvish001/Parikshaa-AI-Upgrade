Naye enrolment system ke pehle din 212 bachche load nahi hue. Wajah thi phone number ka na hona, aur ek pahaadi gaon mein phone hain hi nahi. Education officer kehti hain: "Bachche ko tabhi roko jab row sach mein galat ho. Baaki mein school ko bata do aur aage badho." Ab har code ka level wo khud tay karti hain.

**`sort_rows(levels, rows)` likho.** `levels` har code ka level batata hai: `error`, `warning` ya `off`. `rows` dicts ki list hai:

- `row`: sheet ka row number;
- `found`: is row mein checks ko mile codes, sab alag;
- `agreed`: wo codes jinke liye school ne likha hai "haan, ye sahi hai".

Niyam:

- `error` row ko rokta hai. School use maan kar hata **nahi** sakta.
- `warning` row ko kabhi nahi rokti. Uska code `agreed` mein ho to use dobara nahi batate.
- Jo code `off` hai, use kabhi nahi batate aur wo kuch nahi rokta.
- Jo code **`levels` mein nahi hai**, wo naya hai aur us par abhi kisi ne faisla nahi kiya. Use `error` maano.

Teen lists wala dict return karo:

- `loaded`: un rows ke number jo ruki nahi, diye gaye kram mein;
- `stopped`: ruki hui rows ke number, diye gaye kram mein;
- `messages`: jo kuch batana hai uska ek `[row, level, code]`, row by row. Row ke andar pehle saare errors, phir warnings, aur dono group `found` ka kram rakhte hain. Ruki hui row apni warnings bhi batati hai.
