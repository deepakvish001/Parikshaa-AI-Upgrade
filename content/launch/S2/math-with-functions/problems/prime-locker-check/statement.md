At Sunrise Public School, every locker in the long corridor has a number painted on it. This year the principal has a new idea: **only lockers with a prime number get a gold sticker**.

A prime is a number greater than 1 whose only divisors are 1 and itself. So 2, 3, 5 and 7 are prime. The number 1 is **not** prime.

Ramesh, the school helper, will walk the corridor with a roll of stickers. He gives you `t` locker numbers. For each one, **print `YES` if the locker gets a gold sticker, and `NO` if it does not.**

Write a function `isPrime(n)` that returns true when `n` is prime. Locker numbers go up to 10^9, so try divisors only while `i * i <= n`.
