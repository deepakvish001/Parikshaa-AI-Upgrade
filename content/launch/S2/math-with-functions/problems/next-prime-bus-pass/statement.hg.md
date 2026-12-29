Tumhe har student ke liye ek number `n` milta hai. **Har ek ke liye sabse chhota prime number print karo jo `n` se bada ya barabar ho.** To agar `n` prime hai, jawab khud `n` hai. Warna `n + 1`, `n + 2`, aise aage dekho.

Yaad rakho, prime wo number hai jo 1 se bada ho aur jiske divisors sirf 1 aur wo khud hon. To 0 aur 1 prime nahi hain, aur jo student 0 ya 1 maangti hai use 2 milta hai.

Isse do functions se likho:

- `isPrime(n)` true lautata hai agar `n` prime hai, warna false;
- `nextPrime(n)` wo sabse chhota prime lautata hai jo kam se kam `n` ho, aur ye `isPrime` ka use kare.

Jawab `10^9` se thoda bada ho sakta hai. Jaise, `n = 1000000000` ka jawab `1000000007` hai.
