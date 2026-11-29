Kota ke Dussehra mele me har visitor ko ek token milta hai jis par number `n` hota hai. Prize stall ka ek ajeeb niyam hai: **prizes par sirf prime numbers hote hain**. Visitor ko wo prize milta hai jiska number **`n` ke sabse paas ka prime** ho.

Agar `n` khud prime hai, to visitor ko prize `n` milta hai. Agar do primes barabar paas hon, ek `n` ke neeche aur ek upar, to visitor ko **chhota** wala milta hai. Jaise, token 4, 3 aur 5 dono se 1 door hai, isliye use prize 3 milta hai.

Tumhe `t` visitors milte hain. **Har visitor ke liye `n` ke sabse paas ka prime number print karo; tie par chhota prime print karo.**

Do functions likho:

- `isPrime(n)` true lautata hai agar `n` prime hai, warna false;
- `nearestPrime(n)` sabse paas ka prime lautata hai, aur ye `isPrime` ka use kare.

Prime wo number hai jo 1 se bada ho aur jiske divisors sirf 1 aur wo khud hon, isliye 0 aur 1 prime nahi hain. Token 1 ke neeche koi prime nahi, aur uska prize 2 hai. Tokens `10^9` tak jaate hain, isliye `isPrime` ko square root par rukna chahiye. Jawab `10^9` se thoda bada ho sakta hai: token `1000000000` ko prize `1000000007` milta hai.
