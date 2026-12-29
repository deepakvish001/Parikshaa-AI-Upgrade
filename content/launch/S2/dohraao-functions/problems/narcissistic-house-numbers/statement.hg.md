**`t` house numbers me har ek ke liye `YES` print karo agar wo proud hai, warna `NO`.**

`k` digits ki ginti hai. Number **proud** hai agar **har digit ki power `k`** ka sum khud number ho. 153 me 3 digits: 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153, to 153 proud hai. 1634 me 4: 1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634, to 1634 bhi. 154 nahi: 1 + 125 + 64 = 190. Har ek-digit number proud hai, kyunki 7^1 = 7.

Teen functions likho:

- `countDigits(n)` return karta hai ki `n` me kitne digits hain (andar ke zero bhi, to 370 me 3);
- `power(base, exp)` loop se `base` ki power `exp` return karta hai;
- `digitPowerSum(n)` baaki do se har digit ki power `countDigits(n)` ka sum return karta hai.

Numbers 10^9 tak. Sum 2^31 paar kar sakta hai, to 64-bit integer me rakho.
