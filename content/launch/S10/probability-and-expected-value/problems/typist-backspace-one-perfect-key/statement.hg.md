Meena `n` akshar ki ek line type karti hai. Jab sheet par pehle `i − 1` akshar hain, wo akshar `i` type karti hai. Ek attempt me ek minute lagta hai aur wo `a[i]` percent probability se sahi hota hai.

- Sahi ho to sheet par ab `i` akshar hain.
- Galat ho to wo us attempt ko hata deti hai aur aakhri sahi akshar bhi mita deti hai, to sheet par `i − 2` akshar bachte hain. Khaali sheet khaali hi rehti hai.

Shuru karne se pehle uski teacher **ek** position `j` ki practice kara sakti hai. Tab `a[j]`, `100` ho jaata hai.

**`1` se `n` tak har `j` ke liye batao ki sirf position `j` ki practice ho to line poori karne me expected kitne minute lagenge**, modulo `998244353`. Fraction `P/Q` ko `P · Q⁻¹ mod 998244353` ki tarah print karte hain.

Function `timesWithPractice(n, a)` likho (Python aur C me: `times_with_practice`) jo `n` values lautaye.
