Rule `x → (a · x) mod m` se banne wale alag cycles gino.

- Gol garden me beds `0` se `m - 1` hain.
- Bed `x` ko paani dekar ladka bed `(a · x) mod m` par jaata hai.
- Kisi bhi bed se shuru karo, wo hamesha chalta hai, to kabhi na kabhi ek **round** repeat karta hai: beds ka ring jo usi order me aata hai. Khud par le jaane wala bed ek bed ka round hai.

**Garden ke alag rounds gino.** Do rounds same hain agar unke beds same hain.

Function `countRounds(m, a)` likho (Python aur C me: `count_rounds`) jo ye ginti lautaye. Har garden ke liye ye ek baar call hota hai.
