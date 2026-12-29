Fibonacci numbers `0, 1, 1, 2, 3, 5, 8, ...` hain: har ek pichhle do ka jod hai. Diye gaye `n` ke liye `fib(n)` nikaalo, aur ye bhi ki **seedha recursive function use nikaalne me kitni baar call hota hai**.

Function ye hai:

- `fib(0) = 0` aur `fib(1) = 1` (base cases, aage koi call nahi).
- `n ≥ 2` ke liye `fib(n) = fib(n - 1) + fib(n - 2)`.

Har call ek baar ginti me aati hai, base-case wali calls bhi, aur pehli call `fib(n)` khud bhi. To calls ki ginti hai `calls(n) = 1 + calls(n - 1) + calls(n - 2)`, jahan `calls(0) = calls(1) = 1`.

Tumhe `t` sawaal milte hain. Har `n` ke liye **`fib(n)` aur calls ki ginti print karo**, beech me ek space.

Ek recursive function likho:

- `fib(n)` upar wali recursion se hi `fib(n)` lautata hai, aur har baar chalne par global counter `calls` me 1 jodta hai.
- Har sawaal se pehle `calls` ko wapas 0 kar do.

`n` zyada se zyada 30 hai, to ek sawaal zyada se zyada lagbhag 2.7 million calls karta hai, aur recursion zyada se zyada 30 calls gehri jaati hai.
