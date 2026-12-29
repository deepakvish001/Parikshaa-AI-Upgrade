Har position `j` ke liye nikaalo ki sirf `j` kabhi galat na ho, to `n` letters ki line type karne me expected kitne minute lagenge.

Sheet par pehle `i − 1` letters hon to letter `i` type hota hai. Ek koshish ek minute ki hai aur `a[i]` percent probability se sahi hoti hai.

- Sahi ho to sheet par ab `i` letters.
- Galat ho to wo koshish phenk di jaati hai aur aakhri sahi letter bhi mit jaata hai, to sheet par `i − 2` letters. Khaali sheet khaali rehti hai.

Position `j` practice karne se `a[j]` `100` ho jaata hai. Sirf ek position practice hoti hai.

**`1` se `n` tak har `j` ke liye poora karne ke expected minute lautao,** modulo `998244353`. Fraction `P/Q` ko `P · Q⁻¹ mod 998244353` print karo.

Function `timesWithPractice(n, a)` likho (Python aur C me: `times_with_practice`) jo `n` values lautaye.
