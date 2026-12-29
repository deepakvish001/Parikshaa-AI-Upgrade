**`t` numbers `n` me har ek ke liye `n` ke sabse paas ka prime print karo; tie par chhota.**

`n` prime ho to jawab `n`. Token 4, 3 aur 5 dono se 1 door hai, to jawab 3.

Do functions likho:

- `isPrime(n)` `n` prime ho to true, warna false return karta hai;
- `nearestPrime(n)` `isPrime` se sabse paas ka prime return karta hai.

Prime 1 se bada hota hai aur divisors sirf 1 aur khud, to 0 aur 1 prime nahi. 1 ke neeche koi prime nahi, to jawab 2. `n` `10^9` tak hai, to `isPrime` square root par ruke. Jawab `10^9` se thoda bada ho sakta hai: `1000000000` se `1000000007`.
