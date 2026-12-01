Shivaji Park stadium ki seats par number likhe hain: 1, 2, 3, aur aage. Diwali ke cricket match me har us seat ko free laddoo milta hai jiska number **prime** hai. Pappu seats ke ek block ka laddoo stall chalata hai: seat `l` se seat `r` tak, **dono shaamil**.

**`l` se `r` tak kitne prime seat numbers hain?**

Prime wo number hai jo 1 se bada ho aur jiske divisors sirf 1 aur wo khud hon. To **1 prime nahi hai**, aur 2 sabse chhota prime hai.

Do functions likho:

- `isPrime(n)` true lautata hai agar `n` prime hai, aur divisors sirf tab tak jaanchta hai jab tak `i * i <= n`;
- `countPrimes(l, r)` lautata hai ki `l` se `r` tak kitne numbers prime hain, aur ye `isPrime` ka use kare.

Agar block me koi prime nahi hai, to 0 print karo.
