## Samasya

**`q` numbers `n` (10^18 tak) me se har ek ke liye `1 · 1 + 2 · 2 + ... + n · n` modulo `1000000007` print karo. Total `n · (n + 1) · (2n + 1) / 6` hai, aur division exact hai.**

```
Input:
5
1
2
3
10
1000000

Output:
1
5
14
385
163183
```

3 manzilon ke liye baoli me `1 + 4 + 9 = 14` tiles hain. 10 manzilon ke liye formula deta hai `10 · 11 · 21 / 6 = 2310 / 6 = 385`. 10^6 manzilon ke liye asli total 333333833333500000 hai, aur 1000000007 se divide karne par uska remainder 163183 hai.

## Samasya samjho

Turant code par mat koodo. Formula hame diya gaya hai, to sawaal "sum kya hai?" nahi, balki "**jab `n` 10^18 ho, to is formula ko modulo 1000000007 kaise nikaalein?**" hai.

Pehle sizes dekho. `n` 10^18 tak hai. Tab `n + 1` lagbhag 10^18 hai aur `2n + 1` lagbhag 2 · 10^18. Unka product lagbhag **2 · 10^54** hai, 55 digits ka number. Sabse bada 64-bit integer lagbhag 9.2 · 10^18 hai, 19 digits ka number. To C++ ya Java me hum `n · (n + 1)` bhi seedha nahi nikaal sakte.

Pichhli problem ne iske liye auzaar diya tha: **har factor ko pehle reduce karo, aur har multiplication ke baad remainder lo.** Par is formula me kuch aisa hai jo pichhle me nahi tha: **6 se division.** Aur division remainders ke saath waise nahi chalta jaise `+`, `-` aur `·` chalte hain. Yahi yahan ki poori seekh hai.

Ab wo details jo output tay karti hain:

- **Jawab exact total ka remainder hai.** Exact total ek whole number hai, kyunki `n · (n + 1) · (2n + 1)` hamesha 6 ka multiple hai.
- **Jawab 0..1000000006 me hai.** Bahut bade `n` ke liye bhi ye 0 ho sakta hai.
- **Har visitor alag hai.** Hum `q` alag-alag sawaalon ka jawab dete hain.

Hal ka dhaancha, hal jaanne se pehle:

```
for each n: reduce the 3 factors -> multiply them 2 at a time with % -> "divide by 6" the modular way -> print
```

### Input ke baare me sawaal

- Kitne visitors? **1 se 4 · 10^4 tak.**
- `n` kitna bada? **1 se 10^18 tak.** Ye `long long` (C++) ya `long` (Java) me fit hota hai, `int` me nahi.
- Kya `2n + 1` surakshit hai? **Haan, bas.** Ye zyada se zyada 2 · 10^18 + 1 hai, 9.2 · 10^18 se neeche. Par hum `n` ko pehle reduce karke isse bhi bachenge.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan.** Jab 3 factors me se 1 1000000007 ka multiple ho, jaise `n = 1000000007`.
- Kya jawab unique hai? **Haan.** Ye 1 tay whole number ka remainder hai.

Chhote sawaal, par ye theek batate hain ki kaunse operations khatarnaak hain: products (bahut bade) aur division (remainder ke baad allowed nahi).

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 1, 2, 3, 10, 10^6` → `1, 5, 14, 385, 163183`.

**Kyun ye example?** Pehle 3 squares jodkar check ho sakte hain. 10 formula check karta hai. 10^6 pehla case hai jahan asli total, lagbhag 3.3 · 10^17, 1000000007 se bada hai, to remainder sach me lagta hai.

**Example 2:** `n = 166666668, 500000003, 1000000006` → `932098772, 0, 0`.

**Kyun ye example?** 166666668 ke liye lalchaane wala "remainder lo, phir 6 se divide karo" 98765432 deta hai, galat jawab. Baaki 2 ek factor ko 1000000007 ke barabar banaate hain: doosre ke liye `2n + 1 = 1000000007`, aur teesre ke liye `n + 1 = 1000000007`. Asli totals bahut bade hain, par unke remainders 0 hain.

**Example 3:** `n = 1000000008, 10^18` → `1, 40425`.

**Kyun ye example?** Ye dikhata hai ki sirf `n mod 1000000007` maayne rakhta hai. 1000000008 1 chhodta hai, to jawab 1 manzil jaisa hai. 10^18 49 chhodta hai, to jawab 49 manzilon jaisa hai: `49 · 50 · 99 / 6 = 40425`.

Chalo index 0 se shuru karte hain aur squares haath se jodte hain:

- `n = 1`: 1.
- `n = 2`: `1 + 4 = 5`.
- `n = 3`: `1 + 4 + 9 = 14`.
- `n = 4`: `14 + 16 = 30`. Formula: `4 · 5 · 9 / 6 = 180 / 6 = 30`. Dono milte hain.

Observations:

- **Formula `n` jodon ko kuch multiplications me badal deta hai.** Par multiplications ke result bahut bade hain.
- **Remainders ke saath multiplication surakshit hai.** Har factor reduce karo, guna karo, phir reduce karo.
- **Remainders ke saath division surakshit nahi.** Ise hum neeche chhote numbers se check karte hain.
- **Sirf `n mod 1000000007` maayne rakhta hai,** jab division sahi tareeke se ho. Isiliye 10^18 49 jaisa bartaav karta hai.

### Brute force

Seedha tareeka squares ko 1-1 karke jodta hai:

```
s = 0
for i = 1 to n:
    s = (s + (i mod M) * (i mod M)) mod M
print s
```

Ye saaf sahi hai, aur har value chhoti rehti hai. Par `n = 10^18` ke liye loop 10^18 baar chalta hai. 10^9 kadam per second par bhi, jo umeed se zyada hai, ye **10^9 second, lagbhag 30 saal** hai, 1 visitor ke liye. Iska hamara Python version ek wrong solution hai jo pehle bade `n` par time se bahar ho jaata hai.

Chhote tests check karne wala hamara brute force alag hai: Python exact total `n · (n + 1) · (2n + 1) // 6` big integer ki tarah nikaalta hai aur phir remainder leta hai. Python integers ki koi size limit nahi, to ye sahi hai, par C++ aur Java me aisa kuch built-in nahi.

### Optimal

Pehle dekhte hain ki "remainder lo, phir 6 se divide karo" galat kyun hai. Ek chhota modulus lo, `M = 7`, aur `n = 2`. Asli total 5 hai, to jawab `5 mod 7 = 5` hai. Ab lalchaane wala tareeka: product `2 · 3 · 5 = 30`, aur `30 mod 7 = 2`. Phir `2 / 6` whole number bhi nahi; integer division 0 deta hai. **Par ye galat jawab deta hai!** Product 30 6 ka multiple hai, par uska remainder 2 nahi. Remainder lene ne "6 ka multiple" wali property mita di, aur division ka ab koi matlab nahi.

Seekh: **`+`, `-` aur `·` se pehle reduce kar sakte ho, par `/` se pehle nahi.**

To divide kaise karein? Hum "6 se divide karo" ko "**aise number se guna karo jo 6 ko undo kare**" se badalte hain. Use `inv6` kaho: ek number jiske liye `6 · inv6 mod M = 1`. Tab 6 ke multiple `P = 6 · S` ke liye:

```
P · inv6 = S · (6 · inv6), and 6 · inv6 leaves 1, so P · inv6 leaves the same remainder as S.
```

Remainders ke saath multiplication surakshit hai, to hum `P` ko pehle reduce karke bhi `inv6` se guna kar sakte hain. Waapas `M = 7` par: hame `6 · x mod 7 = 1` chahiye. `x = 6` aazmao: `36 = 5 · 7 + 1`. To modulo 7 me `inv6 = 6`. Ab `30 mod 7 = 2`, aur `2 · 6 = 12`, aur `12 mod 7 = 5`. Yahi sahi jawab hai.

`M = 1000000007` ke liye `inv6` kaise milega? **Fermat's little theorem** kehta hai: agar `M` prime hai aur `a` `M` ka multiple nahi, to `a^(M - 1)` ko `M` se divide karne par 1 bachta hai. `a^(M - 1) = a · a^(M - 2)` likho. To **`a^(M - 2) mod M` `a` ka inverse hai.** 1000000007 prime hai, aur 6 uska multiple nahi, to

```
inv6 = 6^(1000000005) mod 1000000007 = 166666668
```

Check karo: `6 · 166666668 = 1000000008 = 1000000007 + 1`. Ye 1 chhodta hai.

Exponent 1000000005 itna bada hai ki 6 ko khud se 10^9 baar guna nahi kar sakte, to hum **binary exponentiation** use karte hain: base ka square karo aur exponent aadha karo. Isme lagbhag 30 kadam lagte hain, kyunki `2^30` lagbhag 10^9 hai.

```cpp
long long power_mod(long long a, long long e) {
    long long result = 1;
    a %= MOD;
    while (e > 0) {
        if (e & 1) result = result * a % MOD;
        a = a * a % MOD;
        e >>= 1;
    }
    return result;
}
```

```java
static long powerMod(long a, long e) {
    long result = 1;
    a %= MOD;
    while (e > 0) {
        if ((e & 1) == 1) result = result * a % MOD;
        a = a * a % MOD;
        e >>= 1;
    }
    return result;
}
```

Ye overflow kyun nahi ho sakta? `result` aur `a` hamesha `M` se neeche hain, to har product `M · M` se neeche hai, lagbhag 10^18, 64 bits ke andar. Hum ise ek baar, visitors se pehle, call karte hain aur `inv6` rakh lete hain. Tum seedha constant 166666668 bhi likh sakte ho, bas tumhe pata ho ki wo kahan se aaya.

Ab 1 visitor ka jawab:

```
a = n mod M
b = (a + 1) mod M          // that is (n + 1) mod M
c = (2a + 1) mod M         // that is (2n + 1) mod M
answer = a · b mod M · c mod M · inv6 mod M
```

**Koi multiplication overflow kyun nahi ho sakta?** Har ek `M` se neeche ke 2 numbers ko guna karta hai: pehle `a · b`, phir us remainder ko `c` se, phir us remainder ko `inv6` se. Har product `M · M` se neeche hai, lagbhag `1.000000014 · 10^18`. Aur `2a + 1` `2M` se neeche hai, lagbhag 2 · 10^9. Kuch bhi 9.2 · 10^18 ke paas nahi jaata.

Chalo `n = 10` chalaate hain: `a = 10`, `b = 11`, `c = 21`. `10 · 11 = 110`, `110 · 21 = 2310`. Phir `2310 · 166666668`. Kyunki `2310 = 6 · 385`, ye `385 · (6 · 166666668) = 385 · 1000000008 = 385 · 1000000007 + 385` hai. Remainder **385** hai. Inverse ne theek wahi kiya jo 6 se division karta.

`n = 10^18` chalaao: kyunki `10^9` -7 chhodta hai, `10^18` chhodta hai `(-7) · (-7) = 49`. To `a = 49`, `b = 50`, `c = 99`, aur jawab 49 manzilon jaisa hai: **40425**. Isiliye sirf `n mod M` maayne rakhta hai: inverse wala formula `a` ke alawa kuch use nahi karta.

Ab Example 2 ka pehla visitor chalaao, `n = 166666668`, jahan galat mod dikhta hai. `a = 166666668`, `b = 166666669`, `c = 333333337`. Tab `a · b mod M = 194444446`, aur `c` se guna karke remainder `P = 592592597` hai. Galat tareeka divide karta hai: `592592597 / 6 = 98765432`, 5 bachta hai. Wo bacha hua 5 khatre ki ghanti hai: `P` 6 ka multiple nahi, to `/ 6` ne kuch phenk diya. Sahi tareeka guna karta hai: `592592597 · 166666668 mod M = 932098772`. Ulta check karo: `6 · 932098772 = 5592592632`, aur `5592592632 - 5 · 1000000007 = 592592597`, jo `P` hai. To 932098772 sach me remainders ki duniya me "`P` ko 6 se divide kiya" hai.

Example 1 me galat tareeke ne sahi jawab kyun diye? Kyunki wahan asli total `S` ka remainder `M / 6` se neeche hai. Tab `6 · (S mod M)` ab bhi `M` se neeche hai, to wo khud apna remainder hai, aur use 6 se divide karna sanyog se chal jaata hai. Jaise hi `S mod M` `M / 6` ya zyada ho, jo random `n` ke liye 6 me se 5 baar hota hai, `6 · (S mod M)` ghoom jaata hai aur division toot jaata hai. Sirf chhote `n` wala test set ye galti kabhi nahi pakadta, isliye hamare tests me bahut se aise `n` hain jinka jawab `M / 6` se upar hai.

Ek doosra sahi tareeka bhi hai, jo hamara C program use karta hai: **kisi bhi remainder se pehle 6 ko kaat do**. `n` aur `n + 1` me se 1 even hai: use 2 se divide karo. `n`, `n + 1` aur `2n + 1` me se 1 3 ka multiple hai: use 3 se divide karo (aadha karne ke baad wahi numbers phir check karo; aadha kiya number agar 3 ka factor rakhta tha to ab bhi rakhta hai). Ab 3 exact numbers ka product bina kisi division ke asli total hai, to har ek reduce karo aur guna karo. Ye isliye chalta hai kyunki hum exact numbers divide karte hain, remainders nahi. Isme `2n + 1` exact number ki tarah chahiye, jo 64 bits me sirf isliye fit hota hai kyunki 2 · 10^18 + 1 9.2 · 10^18 se neeche hai. Inverse wala tareeka zyada general hai: ye kisi bhi divisor ke liye chalta hai jo `M` ka multiple na ho, tab bhi jab dikhe nahi ki wo kis factor ko divide karta hai.

> **Note:** Prime modulus ke neeche division inverse se multiplication hai: `x / d` ban jaata hai `x · d^(M - 2) mod M`, jab `d` `M` ka multiple na ho. Remainder ko kabhi `/` se divide mat karo.

Ab doosra lalchaane wala galat mod. Formula jaanne wala learner `long` me `n * (n + 1) * (2 * n + 1) / 6 % MOD` likhta hai. Chhote tests par ye theek lagta hai. **Par `n = 1664511` par product 2^63 paar karke ghoom jaata hai**, aur har bada `n` kachra deta hai. Sabse bada surakshit `n` 1664510 hai, 10^18 ke aas-paas bhi nahi. Seekh: pehle reduce karo, phir ek baar me `M` se neeche ke 2 numbers guna karo.

**C++: reduce karo, 2 ke jode me guna karo, `inv6` se guna karo.**

```cpp
long long inv6 = power_mod(6, MOD - 2);
for (int i = 0; i < q; i++) {
    long long n;
    cin >> n;
    long long a = n % MOD;
    long long b = (a + 1) % MOD;
    long long c = (2 * a + 1) % MOD;
    long long s = a * b % MOD * c % MOD * inv6 % MOD;
    cout << s << "\n";
}
```

**Java: wahi `long` ke saath.**

```java
long inv6 = powerMod(6, MOD - 2);
for (int i = 0; i < q; i++) {
    long n = in.nextLong();
    long a = n % MOD;
    long b = (a + 1) % MOD;
    long c = (2 * a + 1) % MOD;
    long s = a * b % MOD * c % MOD * inv6 % MOD;
    out.append(s).append('\n');
}
```

Expression `a * b % MOD * c % MOD * inv6 % MOD` left se right padha jaata hai: `((((a * b) % MOD) * c) % MOD * inv6) % MOD`. To har `*` ke left me ek reduced number hai.

## Code likho

Agar inverse saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `n` 64-bit variable me padha gaya hai aur kisi product se pehle reduce hua hai?
- Kya har product `MOD` se neeche ke 2 numbers ka hai?
- Kya 6 se division `inv6` se multiplication hai, `%` ke baad kabhi `/` nahi?
- Kya `inv6` 166666668 hai, aur kya `6 · inv6` 1 chhodta hai?
- Kya `MOD` integer 1000000007 hai?

[[code-tabs]]

Python, C++, Java aur JavaScript 3 factors reduce karte hain aur 6 ke inverse se guna karte hain, jo binary exponentiation se ek baar milta hai (Python apna built-in `pow(6, MOD - 2, MOD)` use karta hai, jo wahi loop karta hai). C program doosra tareeka dikhata hai: wo exact `n`, `n + 1` aur `2n + 1` ko pehle 2 aur 3 se divide karta hai. JavaScript `BigInt` use karta hai, kyunki `n` aur products 2^53 paar karte hain. Java input `In` reader se padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har visitor dekhte hain: 3 reduced factors, phir products aur inverse.

[[visual:squares-dry-run]]

1, 2, 3 aur 10 ke liye remainders khud numbers hain, aur inverse theek `/ 6` jaisa kaam karta hai. 10^6 ke liye asli total 1000000007 paar karta hai, aur remainder 163183 bina kisi 10^18 se bade product ke nikalta hai.

**Time complexity:** `inv6` ke liye ek baar O(log M), lagbhag 30 squarings, phir har visitor ke liye O(1), to kul O(q + log M). `q = 4 · 10^4` ke liye ye kuch laakh operations hain, jabki loop har visitor ke liye 10^18 jod karta.

**Space complexity:** Output ke alawa O(1).

Dilchasp observations:

- **`+`, `-` aur `·` remainders ke baad bhi tikte hain; `/` nahi.** Division inverse se multiplication ban jaata hai.
- **Prime modulus ke liye Fermat inverse deta hai:** `d^(M - 2) mod M`, binary exponentiation se lagbhag 30 kadam me.
- **6 ka inverse 166666668 hai,** kyunki `6 · 166666668 = M + 1`. Har inverse ko aise check kar sakte ho.
- **Jawab sirf `n mod M` par nirbhar hai.** To 10^18 49 jaisa aur 1000000008 1 jaisa bartaav karta hai.
- **Jab `n`, `n + 1` ya `2n + 1` `M` ka multiple ho, jawab 0 hai.** `M` se neeche ke `n` ke liye ye `n = 500000003` ya `n = 1000000006` hai.

Humne kaise test kiya:

- Exact Python big-integer formula ne har chhota test check kiya.
- Lagbhag `M / 6` se upar jawab wale tests, jaise `n = 166666668`, "remainder, phir 6 se divide" pakadte hain.
- `n = 1664511` ke aas-paas ke tests, aur saare bade tests, seedha 64-bit product pakadte hain.
- `n = 10^18` wala test loop ko time se bahar kar deta hai.
- Jin tests me ek factor `M` ka multiple hai, jaise `n = 1000000007`, `1000000006`, `500000003` aur `3000000021`, wo 0 dete hain.
- `M` ke multiples se thoda upar wale tests bade asli totals se chhote jawab dete hain.

Aam galtiyan:

- Remainder lene ke baad 6 se divide karna.
- Reduce karne se pehle `n · (n + 1)` guna karna.
- `n` reduce karna par `2 * n + 1` bina reduce kiye `n` se 32-bit type me nikaalna.
- `<cmath>` ka `pow(6, M - 2)` use karna, jo floating-point power hai, modular nahi.
- Inverse yaad se galat likhna; hamesha check karo `6 · inv6 mod M = 1`.

Is chapter ke related problems: `mod-ledger-ops` (remainder ke neeche `+`, `-` aur `·` ke seedhe niyam), `power-with-digit-exponent` (10^5 digits ke exponent ke saath binary exponentiation), aur `geometric-sum-mod` (division wala ek aur closed formula, `r - 1` se, jahan divisor khud `M` ka multiple ho sakta hai).

Interview follow-ups:

- **`1^3 + 2^3 + ... + n^3` ka kya?** Ye `(n(n + 1) / 2)^2` hai. 2 ka inverse use karo, jo 500000004 hai, phir square karo.
- **Agar modulus prime na ho, jaise 10^9?** Fermat lagu nahi hota, aur 10^9 ke modulo 6 ka koi inverse nahi kyunki dono me factor 2 common hai. "Pehle kaato" wala tareeka use karo: exact factors ko 2 aur 3 se divide karo, phir reduce karo.
- **Agar divisor `M` ka multiple ho sakta hai to?** Tab uska koi inverse nahi. Us case ko alag se sambhaalna padega, jaise `geometric-sum-mod` me.
- **Kya kai inverses tez mil sakte hain?** Haan: 1..n ke saare inverses O(n) me `inv[i] = -(M / i) · inv[M mod i] mod M` se milte hain. Ye aage ki problems me aata hai.
- **Agar `n` 10^5 digits ke saath diya ho to?** Use digit-dar-digit reduce karo, `a = (a · 10 + d) mod M`; baaki sab wahi, kyunki sirf `n mod M` maayne rakhta hai.

**Revision card:** squares ka sum `= n(n + 1)(2n + 1) / 6`; `a = n % M`, `b = (a + 1) % M`, `c = (2a + 1) % M`; jawab `a · b % M · c % M · inv6 % M`, jahan `inv6 = 6^(M - 2) mod M = 166666668`; `%` ke baad kabhi `/` nahi; har query O(1).

**Remainder sum aur product yaad rakhta hai par divisibility bhool jaata hai: prime modulus ke neeche divide karne ke liye, us inverse se guna karo jo Fermat tumhe deta hai.**
