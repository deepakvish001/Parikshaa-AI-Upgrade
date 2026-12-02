## Samasya

**10^6 tak ke `q` numbers `x` diye hain. Har ek ko prime powers ke gunaa ki tarah print karo: terms `p^e` sabse chhote prime se sabse bade tak, spaces se alag, ya `1` jab `x = 1`.**

```
Input:
5
12 1 7 45 60

Output:
2^2 3^1
1
7^1
3^2 5^1
2^2 3^1 5^1
```

`12 = 2 · 2 · 3`, to 2 do baar aata hai aur 3 ek baar: `2^2 3^1`. Number 1 ka koi prime factor nahi, to uski line `1` hai. 7 prime hai. `45 = 3 · 3 · 5` aur `60 = 2 · 2 · 3 · 5`.

## Samasya samjho

Turant code par mat koodo. 1 number ko factorize karna S1 ka task hai. Yahan 10^5 tak numbers hain, aur output format sakht hai, to dono ko pakka karte hain.

Task, tukde tukde me:

- **Prime power term** `p^e` hai: prime `p`, ek caret, aur exponent `e`, yaani `p` `x` ko kitni baar divide karta hai. `x = 45` ke liye 3 use do baar divide karta hai (`45 / 3 = 15`, `15 / 3 = 5`, aur 5 3 se divide nahi hota), to term `3^2` hai.
- **Har exponent likha jaata hai,** 1 bhi. To 7 `7^1` print hota hai, `7` nahi.
- **Primes badhte order me jaate hain.** `60` `2^2 3^1 5^1` hai, kabhi `5^1 3^1 2^2` nahi. Ye zaroori hai: jo tareeka primes kisi aur order me dhoondhta hai use sort karna padega, warna line galat hai.
- **Number 1 `1` print karta hai.** Uska koi prime factor nahi. Khaali line galat hai.
- **Terms ke beech 1 space,** aakhir me koi space nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read q and the numbers -> build a table once -> for each x: peel off primes using the table -> print the line
```

> **Note:** Jab output ka format exact ho, to coding se pehle format ko ek chhoti rule list ki tarah likh lo, jaise upar ke bullets. Phir har rule ek check ban jaata hai: order, separator, khaas value, khaali case ki line.

### Input ke baare me sawaal

- Kitne numbers? **1 se 10^5 tak.**
- Ek number kitna bada? **1 se 10^6 tak.** 1 allowed hai.
- Sorted? **Nahi,** aur repeat ho sakte hain.

### Output ke baare me sawaal

- Ek line me kitne terms ho sakte hain? **Zyada se zyada 7.** 8 alag primes wala sabse chhota number `2 · 3 · 5 · 7 · 11 · 13 · 17 · 19 = 9699690` hai, jo 10^6 se upar hai. 7 primes ke saath `510510` sabse chhota hai.
- Exponent kitna bada ho sakta hai? **Zyada se zyada 19,** `2^19 = 524288` ke liye. Har exponent `int` me aata hai.
- Kya jawab unique hai? **Haan.** 1 se upar har poore number ka primes me theek 1 factorization hota hai, aur format order tay karta hai.

Yahan kuch overflow nahi hota: divide karte waqt har number zyada se zyada 10^6 rehta hai. Mushkil speed hai, aur primes ka order.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `12 1 7 45 60` → `2^2 3^1`, `1`, `7^1`, `3^2 5^1`, `2^2 3^1 5^1`.

**Kyun ye example?** Isme khaas value 1 hai, ek prime hai, ek number jiska sabse chhota prime 2 nahi (45), aur 2 aur 3 alag primes wale numbers. Sab itne chhote hain ki dimaag me check ho jaayein.

**Example 2:** `1000000 999983 524288` → `2^6 5^6`, `999983^1`, `2^19`.

**Kyun ye example?** Ye limit tak pahunchta hai. 999983 ek bada prime hai, trial division ka worst case, kyunki koi divisor search ko jaldi nahi rokta. 524288 `2^19` hai, sabse bada mumkin exponent.

**Example 3:** `510510 720720 2` → `2^1 3^1 5^1 7^1 11^1 13^1 17^1`, `2^4 3^2 5^1 7^1 11^1 13^1`, `2^1`.

**Kyun ye example?** 510510 me 7 alag primes hain, 10^6 tak kisi bhi number me sabse zyada, to ye sabse lambi line hai. 720720 bade aur chhote exponents milata hai. 2 wo sabse chhota number hai jo 1 nahi hai.

Chalo index 0 se shuru karte hain aur 60 ko factorize karte hain jaise S1 me seekha, trial division se:

- `d = 2`: `60 % 2 = 0`. Divide: 30, phir 15. `15 % 2 = 1`, ruko. Term `2^2`. Bacha: 15.
- `d = 3`: `3 · 3 = 9 ≤ 15`, aur `15 % 3 = 0`. Divide: 5. Term `3^1`. Bacha: 5.
- `d = 4`: `4 · 4 = 16 > 5`. Loop roko. Bacha hua 5 1 se upar hai, to wo prime hai: term `5^1`.

Line `2^2 3^1 5^1` hai. Trial division primes ko khud hi badhte order me dhoondhta hai, kyunki `d` upar jaata hai. Ye accha hai. Masla kharcha hai.

Observations:

- **Trial division theek tab slow hai jab `x` prime ho ya uska koi bada prime factor ho.** 999983 ke liye ye 2 se 999 tak har `d` aazmaata hai, lagbhag 1000 kadam, aur kuch nahi milta.
- **Saare numbers zyada se zyada 10^6 hain,** to number se index hone wali table mumkin hai: 10^6 entries.
- **Agar hume har number ka 1 prime factor pata ho, to factorize karna lookups ki ek chain ban jaata hai.** Ye jaanna ki 60 ka factor 2 hai `60 = 2 · 30` deta hai; ye jaanna ki 30 ka factor 2 hai `30 = 2 · 15` deta hai; aur aage.
- **Agar wo store kiya factor sabse chhota ho, to chain primes ko badhte order me deti hai,** theek wahi format jo chahiye.

### Brute force

Har number ke liye alag se trial division:

```
for each x:
    if x == 1: print 1, continue
    d = 2
    while d * d <= x:
        if x % d == 0: count how many times d divides x, write d^e
        d = d + 1
    if x > 1: write x^1      (the leftover is a prime)
    print the terms
```

Ye sahi hai, aur ye hamara `brute.py` hai. Kitna slow? 10^6 ke paas ke number ke liye ye `√(10^6) = 1000` kadam tak karta hai. 10^5 numbers ke saath ye **10^5 · 1000 = 10^8 kadam** tak hai. C++ me ye lagbhag aadha second hai, to wahan pass bhi ho jaata. Par Python me har kadam bahut mehenga hai: hamare tests me 9 · 10^4 bade primes hain, aur trial division wala program `wrong-trial-each.py` unpar lagbhag 12 seconds leta hai, jabki limit 3 seconds hai. Aur agar limit 10^6 ki jagah 10^7 hoti, to C++ bhi mushkil me hota.

Ek "better" version sirf 1000 tak ke primes se divide karta hai (wo 168 hain), ek chhoti sieve se. Isse har number ke 1000 kadam 168 ban jaate hain, kul lagbhag 1.7 · 10^7. Ye accha idea hai, aur problem `sieve-primes-factorize-big` ko 10^12 tak ke numbers ke liye iski zaroorat hai. Par 10^6 tak ke numbers ke liye hum bahut behtar kar sakte hain.

> **Note:** Trial division ka kharcha **sabse bade** prime factor ke size par nirbhar hai, is par nahi ki kitne factors hain. 10^6 ke paas ka prime sabse bura input hai. Jab factorizer ki speed test karo, to use bade primes do, random numbers nahi.

### Optimal

Ek table `spf[v]` banao, `v` ka **sabse chhota prime factor**, har `v` ke liye `m` tak, jo input ka sabse bada number hai. Tab `x` ko factorize karna hai:

```
while x > 1:
    p = spf[x]
    e = 0
    while x % p == 0: x = x / p, e = e + 1
    write p^e
```

Har round `x` me bacha sabse chhota prime padhta hai, uski saari copies hataata hai, aur aage badhta hai. Agla `spf[x]` bache hue ka sabse chhota prime hai, jo `p` se bada hai (`p` ki saari copies ja chuki hain). To **primes badhte order me nikalte hain,** bina sorting ke.

Har number par kitne kadam? Har division `x` ko kam se kam aadha karta hai (sabse chhota prime kam se kam 2 hai), to zyada se zyada `log2(10^6) ≈ 20` divisions hain. Trial division ke 1000 se tulna karo.

`spf` kaise bharein? Ek sieve se, lagbhag prime sieve jaisi:

1. Har `v` ke liye `spf[v] = v` set karo. Prime ke liye ye pehle se sahi hai: uska sabse chhota prime factor wo khud hai.
2. Har `p` ke liye 2 se jab tak `p · p ≤ m`: agar `spf[p] == p`, to `p` prime hai. Uske multiples `j = p · p, p · p + p, ...` par `m` tak chalo, aur **agar `spf[j]` abhi bhi `j` hai**, to `spf[j] = p` likho.

Check "agar `spf[j]` abhi bhi `j` hai" hi poori trick hai. Primes badhte order me aate hain, to `j` tak pahunchne wala **pehla** prime `j` ko divide karne wala sabse chhota prime hai. Check sirf us pehle ko likhne deta hai. Koi baad ka, bada prime dekhta hai ki `spf[j]` pehle se set hai aur use chhod deta hai.

Hum phir `p · p` se kyun shuru kar sakte hain? Ek composite `j` lo jiska sabse chhota prime `p` hai. Tab `j = p · k` jahan `k ≥ p` (`k` ka har prime kam se kam `p` hai), to `j ≥ p · p`, aur `p` ki walk use pahunchti hai. `p · p` se neeche ke `p` ke multiples ka ek chhota prime factor hai, jo pehle hi apni value likh chuka.

Chalo Example 1 ke liye table bharte hain, jahan `m = 60`:

- `p = 2`: prime. 4, 6, 8, ..., 60 ke `spf` me 2 likho.
- `p = 3`: prime. 9, 12, 15, ..., 60 par chalo. Sirf odd wale abhi unset hain: `spf[9] = spf[15] = spf[21] = ... = spf[57] = 3`. 12, 18, 24 aur baaki even wale 2 rakhte hain.
- `p = 4`: `spf[4] = 2`, 4 nahi, to 4 prime nahi. Chhodo.
- `p = 5`: prime. 25, 30, ..., 60 par chalo. Unset hain 25, 35 aur 55: unhe 5 milta hai. 30 2 rakhta hai, 45 3 rakhta hai.
- `p = 6`: `spf[6] = 2`, prime nahi. Chhodo.
- `p = 7`: `7 · 7 = 49 ≤ 60`, aur 7 prime hai. 49 aur 56 par chalo: 49 ko 7 milta hai, 56 2 rakhta hai.
- `p = 8`: `8 · 8 = 64 > 60`. Ruko.

Ab lookups se factorize karo:

- `12`: `spf[12] = 2`. Do baar divide: 3. Term `2^2`. `spf[3] = 3`. Ek baar divide: 1. Term `3^1`. Line `2^2 3^1`.
- `1`: khaas case. Line `1`.
- `7`: `spf[7] = 7`. Ek baar divide: 1. Line `7^1`.
- `45`: `spf[45] = 3`. Do baar divide: 5. Term `3^2`. `spf[5] = 5`. Term `5^1`. Line `3^2 5^1`.
- `60`: `spf[60] = 2`, do baar, 15. `spf[15] = 3`, ek baar, 5. `spf[5] = 5`, ek baar, 1. Line `2^2 3^1 5^1`.

Kahin bhi trial division nahi.

Ab lubhaane wale galat raaste.

Pehla hai **check hata dena**. "Har prime `i` ke liye uske saare multiples par `spf[j] = i` set karo" likhna aur ye na sochna ki pehle kaun likhta hai, swaabhaavik hai. **Isse galat jawab milta hai!** `j = 12` ke liye prime 2 2 likhta hai, aur phir prime 3 uske upar 3 likh deta hai. Sieve ke baad `spf[12] = 3`: **sabse bada** prime factor, sabse chhota nahi. Factorize karna phir bhi khatam hota hai, aur sahi primes aur exponents bhi deta hai, par **ghatte** order me: `3^1 2^2`. Example 1 ise pehle hi number par dikhata hai. Hamara `wrong-spf-overwritten.java` ye galti karta hai. Seekh: jab kai likhne wale ek hi dabbe tak pahunch sakte hain, to tay karo kaun jeete, aur code se wo lagu karwao.

Doosra hai **primes ko unset chhodna**. Kuch learners table 0 se shuru karte hain aur sirf composite numbers likhte hain, ye soch kar ki "prime ka koi chhota factor nahi, to store karne ko kuch nahi". Tab `spf[7] = 0`. Factor loop `p = 0` padhta hai aur `x % 0` nikalta hai: zero se division, jo har bhasha me crash karta hai (Python `ZeroDivisionError` deta hai, C++ aur Java crash karte ya exception dete hain). Har composite number ek prime par khatam hota hai, to ye lagbhag har input par crash karta hai. Hamara `wrong-primes-unset.py` yahi karta hai. `spf[v] = v` se shuru karna masla hata deta hai: sieve shuru hone se pehle hi primes sahi hain.

Teesra hai **khaas case 1**. Bina check ke `x = 1` ke liye `while (x > 1)` kabhi nahi chalta, line me koi term nahi, aur program khaali line print karta hai. Format `1` kehta hai. Hamara `wrong-one-empty.cpp` ise chhod deta hai.

> **Note:** Jo sieve har number ke liye "koi factor" store karti hai wo sabse chhota, sabse bada, ya koi bhi store kar sakti hai. Sabse chhote ke liye badhte order me primes ke saath "sirf agar abhi unset" check chahiye. Sabse bada wo hai jo bina check ke milta hai. Jaano ki tumhara code kaunsa banata hai, kyunki output ka order usi par nirbhar hai.

**Ye sahi kyun hai?** Upar ki dalil se, sieve ke baad `spf[v]` 2 se `m` tak har `v` ka sabse chhota prime factor hai. Factor loop me `p = spf[x]` `x` ko divide karta hai, to jab tak ho sake usse divide karna `p` ka exact exponent deta hai. Jo bacha usme `p` factor nahi aur koi chhota prime nahi (wo pehle hat gaye), to agla `spf` `x` ka agla bada prime hai. Loop `x = 1` par khatam hota hai, original number ka har prime ek baar, badhte order me, likhne ke baad.

**C++: table, phir har number ke liye lookups ki chain.**

```cpp
vector<int> spf(m + 1);
for (int v = 0; v <= m; v++) spf[v] = v;
for (long long p = 2; p * p <= m; p++) {
    if (spf[p] == p) {
        for (long long j = p * p; j <= m; j += p) {
            if (spf[j] == j) spf[j] = (int)p;
        }
    }
}
// for one number x:
if (x == 1) { out += "1\n"; }
else {
    string parts;
    while (x > 1) {
        int p = spf[x], e = 0;
        while (x % p == 0) { x /= p; e++; }
        if (!parts.empty()) parts += ' ';
        parts += to_string(p) + "^" + to_string(e);
    }
    out += parts + "\n";
}
```

Separator pehle term ke alaawa har term se **pehle** joda jaata hai, to aakhir me space nahi aata. Saari lines 1 string me jaati hain, ek baar print.

**Java: wahi `int[]` aur `StringBuilder` ke saath.**

```java
int[] spf = new int[m + 1];
for (int v = 0; v <= m; v++) spf[v] = v;
for (long p = 2; p * p <= m; p++) {
    if (spf[(int) p] == p) {
        for (long j = p * p; j <= m; j += p) {
            if (spf[(int) j] == j) spf[(int) j] = (int) p;
        }
    }
}
// for one number x:
if (x == 1) out.append("1\n");
else {
    boolean first = true;
    while (x > 1) {
        int p = spf[x], e = 0;
        while (x % p == 0) { x /= p; e++; }
        if (!first) out.append(' ');
        first = false;
        out.append(p).append('^').append(e);
    }
    out.append('\n');
}
```

Dono square ke liye 64-bit `p` aur `j` use karte hain, prime sieve wali hi wajah se: agar loop kabhi 10^6 ke paas ke `p` ke saath chalta, to `p · p` `2^31 - 1` paar kar jaata. Yahan loop `p = 1000` par rukta hai, par is aadat ka koi kharcha nahi.

## Code likho

Agar table aur chain saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `spf[v]` `v` se shuru hota hai, taaki primes bina likhe sahi hon?
- Kya multiple tabhi likha jaata hai jab `spf[j] == j`, taaki sabse chhota prime jeete?
- Kya sieve input ke **sabse bade** number tak bani hai?
- Kya factor loop agle lookup se pehle `p` ki **saari** copies divide kar deta hai?
- Kya terms ke beech theek 1 space hai, aakhir me koi nahi, aur exponent 1 ke liye `^1`?
- Kya `x = 1` `1` print karta hai?

[[code-tabs]]

Saare 5 programs `m` jaanne ke liye pehle har number padhte hain, "sirf agar abhi unset" wali sieve se `spf` bharte hain, aur har number ko lookups se factorize karte hain. Wo har term `p^e` ki tarah print karte hain, pehle ke alaawa har term se pehle 1 space. C table ko `static` rakhta hai aur output 1 buffer me likhta hai; ek line me zyada se zyada 7 terms hain, to har line ke liye 64 characters kaafi hain. JavaScript table `Int32Array` me rakhta hai; uska `x /= p` exact hai kyunki `p` `x` ko divide karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain har prime table se kaise nikalta hai.

[[visual:spf-dry-run]]

12 ko 2 lookups chahiye, 45 ko 2, 60 ko 3, 7 ko 1, aur 1 ko koi nahi. Har lookup ek poora prime uski saari copies ke saath hataata hai, to kadam bahut chhote hain.

**Time complexity:** O(M log log M + q · log x), jahan `M` sabse bada number hai. Sieve `√M` tak ke har prime ke multiples par chalti hai, lagbhag `M · log log M` kadam. Phir har number zyada se zyada lagbhag 20 divisions leta hai. `M = 10^6` aur `q = 10^5` ke liye ye kuch million kadam hain, jabki trial division ke 10^8 tak.

**Space complexity:** table ke liye O(M): 10^6 `int` values, lagbhag 4 MB.

Dilchasp observations:

- **Sabse chhota prime factor store karo, aur factorize karna lookups ban jaata hai.** Table har `v` ke liye ek saath "`v` ka 1 prime kya hai?" ka jawab deti hai.
- **Sabse chhota order muft me deta hai.** Har baar sabse chhota prime utaarna primes ko badhte order me list karta hai.
- **"Pehle kaun likhta hai" ek design ka faisla hai.** Check ke saath sabse chhota prime jeet ta hai; bina check ke sabse bada.
- **Shuru me `spf[v] = v` har prime sambhaal leta hai.** Sieve me ya loop me koi khaas case nahi chahiye.
- **Chain zyada se zyada `log2 x` lambi hai,** kyunki har division number ko kam se kam aadha karta hai.

Humne kaise test kiya:

- Brute force, har number par trial division, ne har chhota test check kiya.
- Har test jisme 2 ya zyada alag primes wala number hai, overwrite hui table (ghatta order) pakadta hai.
- Har test jisme prime hai, ya prime par khatam hone wala composite, wo table pakadta hai jisme primes 0 par chhode gaye.
- Doosre numbers ke beech 1 wale tests khaali line pakadte hain.
- 10^6 ke paas ke 9 · 10^4 primes wale tests Python me trial division ko lagbhag 12 seconds chalwaate hain.
- `2^19` aur `3^12` jaise powers, aur 7 primes wala number 510510, lambe exponents aur lambi lines check karte hain.

Aam galtiyan:

- Bina check ke `spf[j] = p` likhna, aur sabse bada prime pehle paana.
- Primes ko 0 par chhodna aur 0 se divide karna.
- 1 ke liye khaali line print karna.
- `7^1` ki jagah `7` print karna, ya line ke aakhir me space.
- Har lookup par `p` se sirf ek baar divide karna, jo `2^2` ki jagah `2^1 2^1` likhta hai.
- Table ko sabse bade number se chhote kisi fixed size tak banana.

Is chapter ke related problems: `prime-count-queries` (prefix count ke saath saadi sieve), `divisor-count-and-sum` (divisors ki ginti aur jod, jo exponents se bhi nikalte hain), `square-product-pairs` (har number ka square-free part dhoondhne ke liye SPF table), aur `sieve-primes-factorize-big` (10^12 tak ke numbers, jahan table namumkin hai aur sirf sieve kiye primes se division chalta hai).

Interview follow-ups:

- **`x` ke kitne divisors hain?** Agar `x = p1^e1 · p2^e2 · ...`, to ginti `(e1 + 1) · (e2 + 1) · ...` hai, seedhe factorization se.
- **Agar numbers 10^7 tak jaayein?** Table 10^7 `int` values hai, 40 MB; ye abhi bhi 256 MB me aata hai. Linear sieve ise har number par theek 1 write me bharti hai.
- **Agar numbers 10^12 tak jaayein?** Table namumkin hai. Sirf 10^6 tak ke primes se divide karo; 1 se upar jo bache wo prime hai.
- **Kya sabse bada prime factor nikaal sakte ho?** Haan: check hatao, aur likhne wala aakhri prime jeet ta hai.
- **Agar sirf alag primes chahiye, exponents nahi?** Wahi chain, har round me `p` ek baar likho.

**Revision card:** `spf[v] = v`; prime `p` jiske liye `p · p ≤ m`, `j = p · p` step `p`: agar `spf[j] == j` to `spf[j] = p`; `p = spf[x]` se factor, saari copies divide, `p^e` likho; `x = 1` ke liye `1`; O(M log log M + q log x).

**Sieve "prime ya nahi" se zyada store kar sakti hai: sabse chhota prime factor store karo, aur har factorization lookups ki ek chhoti chain ban jaati hai jo pehle se order me nikalti hai.**
