**`t` numbers `n` me har ek ke liye strong ho to YES, warna NO print karo.**

Number **strong** hai jab digits ke factorials ka sum khud number ho. `d!` `1 × 2 × ... × d` hai, aur **`0! = 1`**. 145 strong hai: 1! + 4! + 5! = 1 + 24 + 120 = 145. 123 nahi: 1! + 2! + 3! = 1 + 2 + 6 = 9.

Teen functions likho:

- `factorial(d)` ek digit `d` ka `d!` return karta hai;
- `digitFactorialSum(n)` `n` ke saare digits `d` par `factorial(d)` ka sum return karta hai;
- `isStrong(n)` sum `n` ke barabar ho to true return karta hai.
