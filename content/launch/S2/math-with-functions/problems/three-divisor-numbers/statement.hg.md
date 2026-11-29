Ramesh Indore me ek mithai ki dukaan chalate hain. Wo laddoo boxes me pack karte hain, aur unhe box ka size tabhi pasand hai jab use **theek 3 tareekon** se barabar rows me baanta ja sake. `x` laddoo wala box `d` laddoo ki barabar rows me tabhi bant'ta hai jab `d`, `x` ko divide kare. To Ramesh ko `x` tabhi pasand hai jab **`x` ke theek 3 divisors** hon.

Jaise, 9 ke divisors 1, 3 aur 9 hain, to Ramesh ko ye pasand hai. 6 ke chaar divisors hain (1, 2, 3 aur 6), aur 16 ke paanch (1, 2, 4, 8 aur 16), to ye pasand nahi. 1 ka sirf ek divisor hai.

**Har `n` ke liye, 1 se `n` tak (dono shaamil) kitne numbers ke theek 3 divisors hain?**

Isse do functions se likho:

- `isPrime(n)` true lautata hai agar `n` prime hai, warna false;
- `countThreeDivisors(n)` lautata hai ki 1 se `n` tak kitne numbers ke theek 3 divisors hain, aur ye `isPrime` ka use kare.

`n` `10^10` tak ho sakta hai, isliye har number ek-ek karke jaanchna bahut dheema hai. Agar koi number fit na ho, to 0 print karo.
