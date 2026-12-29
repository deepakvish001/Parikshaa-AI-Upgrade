Tumhe `n` ki kuch values milti hain. **Har `n` ke liye, 1 se `n` tak (dono shaamil) kitne numbers `x` ke theek 3 divisors hain?**

Jaise 9 ke divisors 1, 3 aur 9 hain, to wo ginta hai. 6 ke chaar divisors hain (1, 2, 3 aur 6), aur 16 ke paanch (1, 2, 4, 8 aur 16), to wo nahi ginte. 1 ka sirf ek divisor hai.

Isse do functions se likho:

- `isPrime(n)` true lautata hai agar `n` prime hai, warna false;
- `countThreeDivisors(n)` lautata hai ki 1 se `n` tak kitne numbers ke theek 3 divisors hain, aur ye `isPrime` ka use kare.

`n` `10^10` tak ho sakta hai, isliye har number ek-ek karke jaanchna bahut dheema hai. Agar koi number fit na ho, to 0 print karo.
