Kolkata me Ishaan ke maths teacher us har bachche ko ek chhota badge dete hain jo class me **strong number** laaye. Ek number strong hai jab uske **digits ke factorials ka sum** khud us number ke barabar ho.

Yaad karo ki `d!` (d factorial) `1 × 2 × ... × d` hai, aur **`0! = 1`**. Jaise, 145 strong hai, kyunki 1! + 4! + 5! = 1 + 24 + 120 = 145. Par 123 strong nahi hai, kyunki 1! + 2! + 3! = 1 + 2 + 6 = 9.

Tumhe `t` numbers milte hain. **Har number `n` ke liye YES print karo agar wo strong hai aur NO agar nahi.**

Isse teen chhote functions se likho:

- `factorial(d)` ek digit `d` ke liye `d!` lautata hai;
- `digitFactorialSum(n)` `n` ke saare digits `d` par `factorial(d)` ka sum lautata hai;
- `isStrong(n)` true lautata hai agar wo sum `n` ke barabar hai.
