**"1 ek prime hai."** Nahi hai: prime ke theek 2 divisors hote hain, aur 1 ka 1. Jo sieve apni ginti x = 1 se shuru kare, ya check `x >= 1` rakhe, wo har jawab me 1 se galat hai. 2 se shuru karo, aur pakka karo ki `cnt[1] = 0`.

**"Primes ≤ n" banaam "primes < n".** Statement padho. `cnt[n]` n ko bhi ginta hai agar n prime hai; `cnt[n - 1]` nahi ginta. n = 7 ya n = 2 wala test inhe alag pehchaan leta hai.

**`int` ke saath andar ka loop p · p se shuru karna.** 46340 tak ke p ke liye `p * p` `int` me fit hota hai. 2^31 ke paas ke sieve ke liye, ya aise loop ke liye jo bahar ke stop ke bina p ko √N se aage le jaaye, `p * p` overflow hoke negative ho jaata hai, to `j` galat jagah se shuru hota hai. `p * p` aur `j` ke liye 64-bit lo.

**Zaroorat se bahut zyada sieve karna.** 10^9 tak ke sieve ko 1 GB flags chahiye. Agar numbers 10^12 tak hain par sirf kuch hi hain, to 10^6 = √(10^12) tak sieve karo aur un primes se trial division karo. Sieve ki limit values ka square root hai, values nahi.

**`i <= sqrt(n)` ya `int i` ke saath trial division.** `sqrt` `double` me kaam karta hai aur 10^18 ke paas 1 se galat ho sakta hai. `int i`, `i * i` me overflow karta hai jaise hi i 46340 ke paar jaata hai, jo lagbhag 2 · 10^9 se upar ke kisi bhi prime n ke liye hota hai. `for (long long i = 2; i * i <= n; i++)` likho.

**Bache hue prime ko bhool jaana.** Loop ke baad agar n > 1 hai, to wo ek prime factor hai. 2 · 999983 = 1999966 loop ko n = 999983 ke saath khatam karta hai, aur jo program sirf loop ke andar print karta hai wo "2" print karta hai aur aadha jawab kho deta hai.

**Divisors ko pairs me ginna, aur squares.** √n wale loop me i aur n / i 2 divisors hain, siwaay jab i · i = n: tab dono ek hi divisor hain. 36 ke 9 divisors hain, 10 nahi. Multiples walk me ye jaal nahi hai, kyunki wo har divisor ko theek ek baar ginta hai.

**`a * b / gcd(a, b)`.** Product lcm se bahut pehle overflow karta hai. Hamesha `a / g * b`, aur agar lcm khud 10^18 ke paar ja sakta hai, to guna se pehle `a / g > C / b` test karo.

**Negative values ke saath gcd.** C++ aur Java me `%` sign rakhta hai, to differences ka gcd negative aa sakta hai. Har difference ka, ya result ka, `abs` lo.

**Legendre ke formula me p^k banana.** `for (pk = p; pk <= n; pk *= p)` overflow karta hai jab n 10^18 ke paas ho: aakhri `pk *= p` test ke rokne se pehle 2^63 − 1 ke paar chala jaata hai. Uski jagah n ko divide karo: `while (n > 0) { n /= p; e += n; }`.

**"SPF walk O(log x) hai, to SPF sieve sasta hai."** Walk sasti hai; table muft nahi. 10^7 ke liye `spf` 40 MB hai. Agar tumhe sirf "x prime hai ya nahi" chahiye, to flags 4 se 32 guna chhote hain.

**Galat-fehmi: "Sieve O(N log N) hai."** **Saare** d par multiples walk N ln N hai, N = 10^6 ke liye har number par lagbhag 14 steps. Sieve **sirf primes** ke multiples par chalta hai, p · p se, aur wo N ln ln N hai, har number par lagbhag 2 se 3 steps. Isi farak ki wajah se 10^7 tak ka sieve ek second se kaafi kam me khatam hota hai.
