Pune ke Sharma Boys Hostel me corridor ki ek taraf ke rooms ke odd numbers hain, aur floor plan me room `n` ke tirchhe saamne room `n + 2` hai. Warden rooms `n` aur `n + 2` ko **lucky pair** kehte hain jab dono room numbers prime hon. Lucky pairs ke corner rooms sabse pehle paint hote hain.

Yaad rakho: prime wo number hai jo 1 se bada ho aur jiske divisors sirf 1 aur wo khud hon. **1 prime nahi hai.**

Tumhe `t` numbers milte hain. **Har number `n` ke liye YES print karo agar `n` aur `n + 2` dono prime hain, warna NO.**

Isse do functions se likho:

- `isPrime(n)` true lautata hai agar `n` prime hai;
- `isTwinStart(n)` true lautata hai agar `n` aur `n + 2` dono prime hain, aur ye `isPrime` ko do baar bulaye.

Jaise, 11 aur 13 dono prime hain, to 11 ka jawab YES hai. 7 ka jawab NO hai, kyunki 9 = 3 × 3.
