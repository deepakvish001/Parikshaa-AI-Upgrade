Kavya ke college ke paas wale city bus depot ne student passes ke liye naya niyam banaya hai. **Har pass number ek prime number hona chahiye.** Student form par apni pasand ka number `n` bharti hai.

Phir clerk ek prime dhoondhti hai. Agar `n` prime hai, to student ko theek `n` milta hai. Agar nahi, to clerk upar chalti hai: `n + 1`, `n + 2`, aur aise hi aage, aur jo pehla prime milta hai wo de deti hai.

**Har student ke liye wo sabse chhota prime number print karo jo `n` ke barabar ya usse bada ho.**

Yaad rakho, prime wo number hai jo 1 se bada ho aur jiske divisors sirf 1 aur wo khud hon. To 0 aur 1 prime nahi hain, aur jo student 0 ya 1 maangti hai use 2 milta hai.

Isse do functions se likho:

- `isPrime(n)` true lautata hai agar `n` prime hai, warna false;
- `nextPrime(n)` wo sabse chhota prime lautata hai jo kam se kam `n` ho, aur ye `isPrime` ka use kare.

Jawab `10^9` se thoda bada ho sakta hai. Jaise, `n = 1000000000` ka jawab `1000000007` hai.
