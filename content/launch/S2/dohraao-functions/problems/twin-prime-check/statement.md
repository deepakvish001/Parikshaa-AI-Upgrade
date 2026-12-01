In the Sharma Boys Hostel in Pune, the rooms on one side of the corridor have odd numbers, and room `n` faces room `n + 2` diagonally across the floor plan. The warden calls rooms `n` and `n + 2` a **lucky pair** when both room numbers are prime. Lucky pairs get the corner rooms painted first.

Remember: a prime is a number bigger than 1 whose only divisors are 1 and itself. **1 is not prime.**

You get `t` numbers. **For each number `n`, print YES if `n` and `n + 2` are both prime, and NO otherwise.**

Write it with two functions:

- `isPrime(n)` returns true if `n` is prime;
- `isTwinStart(n)` returns true if `n` and `n + 2` are both prime, and it should call `isPrime` twice.

For example, 11 and 13 are both prime, so the answer for 11 is YES. For 7 it is NO, because 9 = 3 × 3.
