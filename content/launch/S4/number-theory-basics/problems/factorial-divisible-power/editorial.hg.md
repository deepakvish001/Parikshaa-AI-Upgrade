## Samasya

**`q` orders ke jawab do. Har order `(n, m)` ke liye, jahan `n` `10^18` tak aur `m` `10^12` tak hai, sabse bada `k` print karo jisse `m^k` `n! = 1 · 2 · ... · n` ko divide kare.**

```
Input:
3
10 12
25 10
6 7

Output:
4
6
0
```

`12^4` `10!` ko divide karta hai par `12^5` nahi, to dukaan 4 exact levels pack kar sakti hai. `10^6` `25!` ko divide karta hai (isiliye `25!` ke aakhir me 6 zeros hain). Aur `7` `6!` ko bilkul divide nahi karta, to 1 level bhi nahi chalta: 0.

## Samasya samjho

Turant code par mat koodo. Kahani me box aur crate hain, par sawaal seedha number theory ka hai: **`n!` me se `m` kitni baar divide karke nikaala ja sakta hai?**

Level 1 har box me `m` laddoo rakhta hai, to ye tab chalta hai jab `m` `n!` ko divide kare. Phir `n! / m` box hain, aur level 2 tab chalta hai jab `m` use divide kare, matlab `m^2` `n!` ko divide kare. Aam taur par, `k` levels theek tab chalte hain jab `m^k` `n!` ko divide kare. Humein sabse bada aisa `k` chahiye.

Pehli baat ye dekho ki **`n!` compute karne ke liye bahut bada hai.** `20!` hi `2 · 10^18` se aage hai, 64 bits ka kinaara. `1000!` me 2568 digits hain. `10^18!` me itne digits hain jitne Dharti par atoms bhi nahi. To hum `n!` ko kabhi rakh kar divide nahi kar sakte. Humein `n!` banaaye bina uske baare me sochna hoga.

Doosri baat: **divisibility primes ki baat hai.** `m` ko primes ke product ki tarah likho, `m = p1^e1 · p2^e2 · ...`. Tab `m^k = p1^(k·e1) · p2^(k·e2) · ...`, aur `m^k` `n!` ko theek tab divide karta hai jab `n!` me kam se kam `k · e1` factors `p1`, kam se kam `k · e2` factors `p2`, aur aise hi hon. To poora sawaal toot jaata hai: **`m` ke har prime `p` ke liye, `n!` me kitne factors `p` hain?**

> **Note:** Ye wahi sawaal hai jo "`n!` ke aakhir me kitne zeros hain", jo tumne shayad `m = 10` ke liye dekha ho. Wahan `10 = 2 · 5`, aur jawab factors 5 ki ginti hai, kyunki 5 2 se kam milta hai. Yahan `m` `10^12` tak koi bhi number hai, to humein `m` ka har prime aur har exponent sambhalna hai, aur ye maan nahi sakte ki kaunsa prime pehle khatam hoga.

Hal ka dhaancha, hal jaane se pehle:

```
sieve the primes up to 10^6 once -> for each order: factorize m, count each prime inside n!, take the minimum -> print q lines
```

### Input ke sawaal

- Kitne orders? **1 se 100 tak.**
- `n` kitna bada? **1 se `10^18` tak.** Ye signed 64-bit number (C++ me `long long`, Java me `long`) me aata hai, par `int` me nahi. JavaScript me ye `2^53` se aage hai, isliye `BigInt` chahiye.
- `m` kitna bada? **2 se `10^12` tak.** Kabhi 1 nahi, to jawab kabhi "infinite" nahi.
- Kya `m` prime ho sakta hai? **Haan,** `10^12` ke paas ka prime bhi. Kya `m` `2^39` jaisi power ho sakta hai? **Haan.**

### Output ke sawaal

- Kitni lines? **Har order ki 1.**
- Kya jawab 0 ho sakta hai? **Haan.** Jaise jab `m` ka koi prime factor `n` se bada ho, kyunki 1 se `n` tak ke kisi number me wo prime nahi hai.
- Jawab kitna bada ho sakta hai? `m = 2` aur `n = 10^18` ke liye ye `999999999999999976` hai, `10^18` se thoda kam. **Iske liye 64 bits chahiye.** Ye phir bhi signed 64-bit number me aata hai, jo lagbhag `9.22 · 10^18` tak jaata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch orders haath se hal karte hain.

**Example 1:** `n = 10`, `m = 12` → `4`.

**Kyun ye example?** `12 = 2^2 · 3` me 2 alag primes hain, aur unme se ek do baar aata hai. To ye dono idea ek saath dikhata hai: har prime gino, aur uske exponent se divide karo.

**Example 2:** `n = 25`, `m = 10` → `6`.

**Kyun ye example?** Ye bhes badla hua trailing zeros problem hai: `25!` ke aakhir me 6 zeros hain. Prime 5 faisla karta hai, aur `25 = 5^2` ek saath 2 factors 5 laata hai, jo wajah hai ki formula me 1 se zyada term hain.

**Example 3:** `n = 6`, `m = 7` → `0`.

**Kyun ye example?** `m` ek prime hai jo `n` se bada hai. `1, 2, ..., 6` me se kisi me 7 nahi, to `7` `6!` ko divide nahi karta. Jawab 0 allowed hai, aur hal ko yahan "infinity" jaisa kuch print nahi karna chahiye.

**Example 4:** `n = 10`, `m = 1024` → `0`, aur `n = 100`, `m = 360` → `24`.

**Kyun ye example?** `1024 = 2^10` ko ek level ke liye 10 factors 2 chahiye, aur `10!` me sirf 8 hain, to exponent jawab ko 0 bana sakta hai chahe prime maujood ho. `360 = 2^3 · 3^2 · 5` me 3 primes hain, aur faisla karne wala akela sabse bada prime nahi: 3 aur 5 barabar hain.

Chalo `i = 1` se shuru karte hain aur `10!` me factors 2 haath se ginte hain. 1 se 10 tak har number dekhte hain aur likhte hain ki 2 use kitni baar divide karta hai:

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| i me factors 2 | 0 | 1 | 0 | 2 | 0 | 1 | 0 | 3 | 0 | 1 |

Total `1 + 2 + 1 + 3 + 1 = 8` hai. To `10! = 2^8 · (an odd number)`. 3 ke liye bhi wahi: numbers 3, 6, 9 me 3 hai, aur 9 me do baar, to `1 + 1 + 2 = 4` factors 3.

Ab Example 1: `12 = 2^2 · 3`. 1 level ko 2 factors 2 aur 1 factor 3 chahiye. 8 factors 2 se hum `2^2` wale hisse ke `8 / 2 = 4` levels bana sakte hain. 4 factors 3 se 3 wale hisse ke `4 / 1 = 4` levels. Dono 4 allow karte hain, to jawab `min(4, 4) = 4` hai.

Chalo wahi 8 ek smart tareeke se ginte hain. Table ko "parton" me dekho:

- Har even number kam se kam 1 factor 2 deta hai. Wo `10 / 2 = 5` hain: 2, 4, 6, 8, 10.
- 4 ka har multiple 1 aur deta hai. Wo `10 / 4 = 2` hain: 4 aur 8.
- 8 ka har multiple phir 1 aur deta hai. Wo `10 / 8 = 1` hai: 8.
- 16 ke multiples: `10 / 16 = 0`. Ruk jaate hain.

`5 + 2 + 1 = 8`. Wahi jawab, aur humne ek bhi number akele nahi dekha.

Observations:

- **Jawab `m` ke primes par minimum hai.** `m` ke har `p^e` ke liye, hissa `p^e` `c_p / e` baar (neeche round karke) dohraaya ja sakta hai, jahan `c_p` `n!` me factors `p` ki ginti hai. Jo prime sabse kam dohraav allow karta hai, wahi faisla karta hai.
- **`c_p = n / p + n / p^2 + n / p^3 + ...`** Ye **Legendre ka formula** hai. Jis number me theek `t` factors `p` hain, wo `p`, `p^2`, ..., `p^t` ka multiple hai, to wo pehle `t` terms me se har ek me ek baar gina jaata hai: kul `t` baar, jo theek uska hissa hai.
- **Terms tezi se chhote hote hain.** Har term pichhle se lagbhag `p` guna chhota hai. `p = 2` aur `n = 10^18` ke liye lagbhag 60 terms hain; bade `p` ke liye sirf kuch.
- **`m` ka koi prime jo `n` se bada ho, `c_p = 0` deta hai.** Tab jawab 0 hai.

**Pehle ek galat mod.** Trailing zeros ke liye humne seekha "factors 5 gino, kyunki 2 hamesha zyada milta hai". Koi ye aadat aage le aata hai: "`m` ka sirf sabse bada prime use karo; chhote primes hamesha zyada milte hain". `m = 10` ke liye ye sahi hai. Par `n = 10` aur `m = 3072 = 2^10 · 3` lo. Sabse bada prime 3 hai, aur `10!` me 4 factors 3 hain, to aadat kehti hai 4. **Par ye galat jawab deta hai!** 1 level ko `2^10` chahiye, aur `10!` me sirf 8 factors 2 hain. Jawab 0 hai. **Seekh: chhota prime `n!` me zyada milta hai, par `m` use kai guna zyada baar maang sakta hai. Hamesha `m` ke har prime ka `c_p / e` milaao.**

**Doosra galat mod.** Koi Legendre ka formula powers banaakar likhta hai:

```
pk = p
while pk <= n:
    count += n / pk
    pk = pk * p
```

Ye perfect dikhta hai, aur Python me hai bhi. C++ aur Java me ye ek overflow chhupata hai. `n = 10^18` aur prime `p = 999983` lo. Tab `p^3 = 999949000866995087`, abhi bhi `10^18` se neeche, to loop wo term jodta hai aur `p^4` nikaalta hai, jo lagbhag `10^24` hai. Signed 64-bit number sirf lagbhag `9.22 · 10^18` tak jaata hai, to `p^4` wrap hokar koi bekaar value ban jaata hai. Agar wo bekaar value positive aur zyada se zyada `n` hai, to loop ek aur galat term jodta hai; agar negative hai, to `n / pk` negative hai. Misaal ke liye, `p = 999907` ke saath Java version `1000094008836` ki jagah `1000094008815` print karta hai. C++ me overflow undefined behaviour hai, jo aur bhi bura hai. **Seekh: `p^i` banaakar use `n` se kabhi mat milaao. Uski jagah `n` ko divide karo: `t = n / p`, phir `t = t / p`, aur aise hi. Numbers sirf chhote hote hain, to kuch overflow nahi ho sakta.**

### Brute force

Seedha tareeka pehli table ke peeche chalta hai: `m` ke har prime `p` ke liye `n` tak `p` ke multiples par chalo aur har ek me factors `p` gino.

```
for each order (n, m):
    factorize m into primes p with exponents e
    best = infinity
    for each (p, e):
        c = 0
        for i = p, 2p, 3p, ... up to n:
            v = i
            while v % p == 0: v = v / p; c = c + 1
        best = min(best, c / e)
    print best
```

Ye saaf taur par sahi hai: ye `1 · 2 · ... · n` me factors `p` theek theek ginta hai, number-dar-number. Chhote `n` ke liye isse bhi seedha check hai `n!` ko big integer ki tarah banana (Python bana sakta hai) aur jab tak `m` divide kare tab tak divide karna; hamara checker 2000 tak ke `n` ke liye yahi karta hai.

Ye walk kitni slow hai? `p = 2` ke liye ye `n / 2` numbers par jaati hai. `n = 10^18` ke saath ye ek hi order ke liye `5 · 10^17` numbers hain. Ek second me `10^9` steps par ye 15 saal se zyada hai. `n = 10^9` bhi 100 orders ke liye bahut slow hoga.

Barbaadi kahan hai? Walk `p` ke har multiple ko alag dekhti hai, par humein sirf ye chahiye ki multiples kitne hain, `p^2` ke multiples kitne hain, aur aise hi. Unme se har ek ek hi division hai.

### Optimal

Hal ke 3 steps hain: `m` ko factorize karo, Legendre ke formula se `n!` ke andar har prime gino, aur minimum lo.

**Step 1: `10^6` tak ke primes, ek baar.** `m ≤ 10^12` ko trial division se factorize karne ke liye humein sirf `√m ≤ 10^6` tak ke divisors try karne hain. Aur sirf **primes** try karne hain: agar 6 jaisa composite number `m` ke bache hisse ko divide kare, to 2 aur 3 ne use pehle hi divide karke hata diya hota, to 6 ab use divide nahi kar sakta. Sieve of Eratosthenes `10^6` tak ke saare primes shuru me ek baar dhoondh leta hai. Wo 78498 hain.

**Yahan sieve kyun maayne rakhta hai?** 100 orders ke saath `10^6` tak har number try karna `100 · 10^6 = 10^8` divisions hai. Sirf primes try karna zyada se zyada `100 · 78498`, lagbhag `7.8 · 10^6`, 12 guna kam. C++ me dono kaafi tez hain. Python me `10^8` divisions 3 second ki limit se bahut zyada lete hain, jabki `7.8 · 10^6` 1 second se kaafi kam. Ek baar sieve karna aur har order ke liye primes dobara use karna wo aadat hai jo bade inputs par chalti hai.

**Step 2: `m` ko factorize karo.** `x = m` rakho. Har sieved prime `p` ke liye jiska `p · p ≤ x`: agar `p` `x` ko divide kare, to jitni baar ho sake divide karo aur wo exponent `e` gino. Jab loop ruke, agar `x > 1` hai, to **bacha hua `x` ek prime hai**, exponent 1 ke saath. Kyun? Agar bacha hua composite hota, to uska koi prime factor zyada se zyada `√x` hota, aur loop use dhoondh leta. Ye bacha hua `10^6` se upar ho sakta hai: `m = 999999999989`, ek prime, ke liye loop kuch nahi paata aur bacha hua khud `m` hai. Bache hue ko bhoolna yahan sabse aam bug hai.

**Step 3: division se Legendre ka formula.** Ek prime `p` ke liye:

```
count = 0
t = n
while t > 0:
    t = t / p
    count = count + t
```

Pehla pass `n / p` deta hai, doosra `(n / p) / p = n / p^2`, teesra `n / p^3`, aur aise hi. (`p` se lagaatar do baar divide karna, har baar neeche round karke, `p^2` se ek baar divide karne jaisa hi hai.) `t` sirf ghatta hai, to overflow nahi, aur loop lagbhag `log_p(n)` baar chalta hai.

**Step 4: milaao.** Jawab `m` ke primes `p^e` par `count / e` (neeche round karke) ka minimum hai.

Chalo Example 2, `n = 25`, `m = 10` par chalte hain:

- Factorize: `p = 2` 10 ko ek baar divide karta hai, `x = 5`. Agla `p = 3`: `3 · 3 = 9 > 5`, ruko. Bacha hua `x = 5 > 1` ek prime hai. To `10 = 2^1 · 5^1`.
- `p = 2`: `t = 25 → 12 → 6 → 3 → 1 → 0`, `count = 12 + 6 + 3 + 1 = 22`. `22 / 1 = 22`.
- `p = 5`: `t = 25 → 5 → 1 → 0`, `count = 5 + 1 = 6`. `6 / 1 = 6`.
- Jawab: `min(22, 6) = 6`.

Dhyaan do ki 5 bache hue ke roop me mila, loop se nahi, kyunki loop `3 · 3 > 5` par ruk gaya. Bache hue wale step ke bina hal sirf prime 2 dekhta aur 22 print karta.

Example 1, `n = 10`, `m = 12`: loop `2^2` paata hai (`x = 3`), phir `3 · 3 > 3` use rok deta hai, aur bacha hua 3 ek prime hai. `count_2 = 5 + 2 + 1 = 8`, `8 / 2 = 4`; `count_3 = 3 + 1 = 4`, `4 / 1 = 4`. Jawab 4.

Example 3, `n = 6`, `m = 7`: loop 2 try karta hai (`2 · 2 ≤ 7`, nahi) aur 3 par ruk jaata hai. Bacha hua 7 ek prime hai. `t = 6 → 0`, `count = 0`. Jawab 0.

**C++.**

```cpp
long long powerInFactorial(long long n, long long p) {
    long long count = 0;
    while (n > 0) {
        n /= p;
        count += n;
    }
    return count;
}
// for each order (n, m):
long long x = m, best = -1;
for (int p : primes) {
    if ((long long)p * p > x) break;
    if (x % p == 0) {
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        long long c = powerInFactorial(n, p) / e;
        if (best == -1 || c < best) best = c;
    }
}
if (x > 1) {
    long long c = powerInFactorial(n, x);
    if (best == -1 || c < best) best = c;
}
```

`(long long)p * p` zaroori hai: `p` `10^6` tak ka `int` hai, aur `int` me `p * p` 46340 se upar ke `p` ke liye `2^31 - 1` se aage chala jaata. Helper ka naam `powerInFactorial` hai, `legendre` nahi: `using namespace std` ke saath C++17 me pehle se ek function `std::legendre` hai (maths library ka ek polynomial), aur usi naam ka doosra function call ko ambiguous bana deta hai. `best = -1` ka matlab "abhi koi prime nahi dekha"; kyunki `m ≥ 2`, kam se kam 1 prime hamesha milta hai, to -1 kabhi print nahi hota.

**Java.**

```java
static long powerInFactorial(long n, long p) {
    long count = 0;
    while (n > 0) {
        n /= p;
        count += n;
    }
    return count;
}
// for each order (n, m):
long x = m, best = -1;
for (int k = 0; k < pc; k++) {
    long p = primes[k];
    if (p * p > x) break;
    if (x % p == 0) {
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        long c = powerInFactorial(n, p) / e;
        if (best == -1 || c < best) best = c;
    }
}
if (x > 1) {
    long c = powerInFactorial(n, x);
    if (best == -1 || c < best) best = c;
}
```

Java me prime pehle `long p` me copy hota hai, to `p * p` 64 bits me banta hai. Sieve `10^6 + 1` size ka `boolean[]` hai, lagbhag 1 MB.

**Ye sahi kyun hai?** Unique factorization se, `m^k` `n!` ko tab aur sirf tab divide karta hai jab `m` me exponent `e` wale har prime `p` ke liye `n!` me `p` ka exponent kam se kam `k · e` ho. Yaani har `p` ke liye `k ≤ c_p / e`, to sabse bada `k` `c_p / e` ka minimum hai, neeche round karke. Legendre ka formula `c_p` exact deta hai, kyunki `t` factors `p` wala har number `i ≤ n` `n / p, n / p^2, ..., n / p^t` me se har ek me ek baar gina jaata hai aur kisi baad wale term me nahi. Factorization step `m` ka har prime dhoondhta hai: `√x` tak wale loop se, aur upar wala akela prime bache hue se.

**Complexity boxes.** Multiples par walk har prime par `O(n / p)` hai, `n = 10^18` ke liye be-umeed. Legendre ka formula har prime par `O(log n)` hai. Factorize karna mehnga hissa hai: har order par 78498 tak try, jab `m` bada prime ho ya `10^6` ke paas ke 2 primes ka product. To poora hal hai sieve, ek baar lagbhag `10^6` steps, plus har order par lagbhag `8 · 10^4`.

## Code likho

Agar 3 steps saaf hain, to code chhota hai. Pehle sanity checks:

- Kya sieve ek baar, orders se pehle, bana hai, aur kya wo `10^6` tak jaata hai?
- Kya factorization loop `p · p > x` par rukta hai, 64 bits me nikaal kar?
- Loop ke baad, kya bacha hua `x > 1` prime ki tarah use hua?
- Kya Legendre ka formula `t` divide karke nikla, `p^i` banaakar kabhi nahi?
- Kya har count apne prime ke exponent `e` se divide hua?
- Kya jawab saare primes par minimum hai, sabse bade prime ki ginti nahi?
- Kya `n`, counts aur jawab 64-bit hain?

**Bache hue wala bug kaisa dikhta hai.** Bache hue step ke bina Example 1 abhi bhi theek dikhta hai: `12 = 2^2 · 3`, loop `3 · 3 > 3` par rukta hai, aur sirf `2^2` use hota hai, to jawab `8 / 2 = 4` hai, jo kismat se sahi nikalta hai. Phir Example 2 fail hota hai: sirf 2 use hota hai aur jawab 6 ki jagah 22 hai. Aur 7 jaise prime `m` ke liye loop kuch bhi nahi paata. Isse dikhta hai ki ek sample kaafi kyun nahi: bug ek lucky barabari ke peeche chhup sakta hai.

**Sabse bade prime wala bug kaisa dikhta hai.** Is problem ke har sample par ye sahi jawab deta hai, kyunki wahan sabse bada prime sach me faisla karta hai ya barabar hai. Ye `n = 12`, `m = 3072 = 2^10 · 3` par fail hota hai: `12!` me 10 factors 2 hain, 1 level ke liye kaafi, aur 5 factors 3, 5 ke liye kaafi. Sahi jawab 1 hai, aadat 5 print karti hai. Hamare hidden tests me aise `m = 2^a · (small odd number)` ka poora group hai.

**Brute force se milaao.** 2000 tak ke `n` ke liye Python `n!` exact bana sakta hai aur use `m` se baar baar divide kar sakta hai. Hazaaron random `(n, m)` par ise tez hal se milaana bache hue wala bug, `e` se divide na karna, aur sabse bade prime ki aadat seconds me pakad leta hai. `p^i` wale overflow ke liye jaan boojh kar `10^18` ke paas ka `n` chahiye, isiliye hidden tests me aise `n` ke saath `10^6` se thoda neeche ke primes hain.

**Python me speed ke baare me.** Sieve `bytearray` slices use karta hai: `is_p[i * i::i] = bytes(...)` `i` ke saare multiples 1 step me kaat deta hai jo C me hota hai, to `10^6` tak sieve 0.1 second se kaafi kam leta hai. Factorization loop `r = isqrt(x)` rakhta hai aur `p > r` milaata hai, jo har baar `p * p` nikaalne se sasta hai, aur `r` ko sirf tab naya karta hai jab `x` badle.

[[code-tabs]]

C++ aur Java code milte hain: ek baar sieve, phir har order ke liye primes se `m` factorize karo, bacha hua use karo, Legendre ke formula ka division wala roop lagao aur minimum rakho. C version wahi program hai ek helper `use_factor` ke saath jo minimum update karta hai. JavaScript `n` ko `BigInt` ki tarah padhta hai, kyunki `10^18` `2^53` se aage hai aur plain number use round kar dega; `m` plain number rehta hai, kyunki `10^12` exact hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har order ke liye hum `m` ka har prime, uska exponent, `n!` ke andar uski ginti aur chalta minimum dekhte hain.

[[visual:laddoo-levels-dry-run]]

Pehla order `2^2` paata hai 8 factors ke saath (4 copies) aur `3^1` 4 factors ke saath (4 copies): 4. Doosra `2^1` paata hai 22 factors ke saath aur phir bacha hua `5^1` 6 factors ke saath: 6. Teesra sirf bacha hua prime 7 paata hai, `6!` me 0 factors ke saath: 0.

**Time complexity:** `M = 10^6` ke liye sieve `O(M log log M)` hai, ek baar. Har order zyada se zyada `π(10^6) = 78498` trial divisions plus `m` ke har prime par `O(log n)` leta hai (zyada se zyada 11 alag primes, kyunki `2 · 3 · 5 · ... · 37`, pehle 12 primes ka product, pehle hi `10^12` se aage hai). 100 orders ke liye ye `10^7` steps se kam hai.

**Space complexity:** sieve aur primes ki list ke liye `O(M)`; har order par `O(1)`.

Dilchasp observations:

- **Bahut bade numbers ko unke primes ke zariye sambhala ja sakta hai.** Hum `n!` ko kabhi nahi chhoote, sirf uske andar har prime ka exponent.
- **Legendre ka formula parton me ginta hai.** `p` ke multiples 1 dete hain, `p^2` ke multiples 1 aur, aur aise hi. Ye wahi "number ke bajaay divisor se gino" wali trick hai jo kai mushkil jod aasaan kar deti hai.
- **Baar baar divide karna guna karne se safe hai.** `n / p / p` `n / p^2` jaisa hi hai, aur ye kabhi overflow nahi kar sakta.
- **Trial division ko sirf primes chahiye aur sirf square root tak, plus 1 bacha hua.** Isiliye `10^6` tak ka sieve `10^12` tak ka har `m` sambhal leta hai.
- **Rukaawat wala prime hamesha sabse bada nahi hota.** Ye wo hai jiska `c_p / e` sabse chhota ho.

Humne kaise test kiya:

- Brute force ne, `n!` ko big integer ki tarah banaakar, 2000 tak ke `n` wala har test check kiya.
- `n` se bada prime `m`, bade prime ka square `m` aur `n = 1` jawab 0 dete hain.
- `m = 2^a · 3` aur 1024 jaisi pure powers sabse bade prime ki aadat aur `e` se divide na karna pakadte hain.
- `n = 100` ke saath `m = 10` aur `m = 30` bhoola hua bacha prime pakadte hain.
- `10^18` ke paas ke `n` ke saath `10^6` se thoda neeche ke primes `p^i` wala overflow pakadte hain.
- `10^12` ke paas ka prime `m`, ya `10^6` ke paas ke 2 primes ka product, factorization ko jitna slow ho sake utna bana dete hain, aur `10^18` ke paas ka `n` multiples par walk ko be-umeed bana deta hai.
- `10^18` ke paas ke `n` ke saath `m = 2` aur `m = 3` `10^18` aur `5 · 10^17` ke paas ke jawab dete hain.

Aam galtiyan:

- Trial division loop ke baad bacha hua prime bhoolna.
- `m` ka sirf sabse bada prime use karna, trailing-zeros wali aadat.
- Ginti ko exponent `e` se divide karna bhoolna.
- 64 bits me `p, p^2, p^3, ...` tab tak banana jab tak `n` se aage na jaaye, jo overflow karta hai.
- Loop condition me `p * p` `int` me nikaalna.
- Python me har order par `10^6` tak har number try karna, jo 100 orders ke liye bahut slow hai.

Is chapter ke related problems: `sieve-primes-factorize-big` (sieved primes se `10^12` tak ke kai numbers factorize karna, wahi Step 2), `spf-factor-lines` (smallest-prime-factor sieve se `10^6` tak ke numbers factorize karna) aur `divisor-count-sum-to-n` (ek bahut bade `n` tak ke saare numbers par ek aur "divisor se gino" wala jod).

Interview follow-ups:

- **Agar sawaal base `b` me `n!` ke trailing zeros ki ginti ho to?** Ye theek yahi problem hai `m = b` ke saath: base `b` me aakhir ka ek zero matlab 1 factor `b`.
- **Agar `m` `10^18` tak ho sakta to?** `10^9` tak trial division bahut slow hai. Tumhe Pollard's rho jaisa tez factorization chahiye hoga, Miller–Rabin primality test ke saath, jo aage ke stage me aate hain.
- **Agar `m^k` ko binomial coefficient `C(n, r)` divide karne wala sabse bada `k` chahiye ho to?** `C(n, r)` me `p` ka exponent `c_p(n) - c_p(r) - c_p(n - r)` hai, Legendre ka formula 3 baar. Baaki sab wahi.
- **Agar `10^5` orders hon par `m ≤ 10^6`?** Tab smallest-prime-factor sieve har `m` ko `O(log m)` steps me factorize kar deta hai, aur har order lagbhag muft hai.
- **Kya `p = 2` ke liye koi closed form hai?** Haan: `c_2(n) = n - (the number of 1 bits in n)`. `n = 10^18` ke liye, jisme 24 one bits hain, ye `999999999999999976` deta hai.

**Revision card:** `10^6` tak ke primes ek baar sieve karo; `m` ko unse factorize karo aur bache hue `x > 1` ko prime maano; har `p^e` ke liye: repeated division se `c = n / p + n / p^2 + ...`; jawab = `min(c / e)`; `p^i` kabhi mat banao; 64-bit.

**Jab koi number banane ke liye bahut bada ho, to uske primes ke exponents ke saath kaam karo; aur jab kai numbers ke product ke andar ek prime gino, to use parton me gino, divide karke, guna karke kabhi nahi.**
