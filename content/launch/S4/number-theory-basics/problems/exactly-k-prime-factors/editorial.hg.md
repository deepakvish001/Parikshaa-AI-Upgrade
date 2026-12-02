## Samasya

**`q` sawaalon ke jawab do. Har `(n, k)` ke liye, jahan `n` `10^6` tak aur `k` 1 se 7 tak hai, print karo ki 1 se `n` tak kitne numbers `x` ke theek `k` distinct prime factors hain.**

```
Input:
4
10 2
12 1
12 2
12 3

Output:
2
8
3
0
```

10 tak sirf 6 aur 10 ke 2 alag primes hain. 12 tak numbers 2, 3, 4, 5, 7, 8, 9 aur 11 ke 1 hai (8 numbers), aur 6, 10 aur 12 ke 2 (3 numbers). 12 tak kisi number ke 3 alag primes nahi; pehla `30 = 2 · 3 · 5` hai.

## Samasya samjho

Turant code par mat koodo. Pehle "distinct prime factors" ko theek se samjho. Hum `omega(x)` likhte hain **un alag primes ki ginti ke liye jo `x` ko divide karte hain**. Repeats nahi gine jaate:

- `12 = 2 · 2 · 3`: alag primes 2 aur 3 hain, to `omega(12) = 2`, 3 nahi.
- `8 = 2 · 2 · 2`: sirf prime 2, to `omega(8) = 1`.
- `30 = 2 · 3 · 5`: `omega(30) = 3`.
- `1` ka koi prime factor hi nahi: `omega(1) = 0`, to 1 kabhi nahi gina jaata, `k` kuch bhi ho.

Ye rahe pehle 12 numbers:

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| primes | - | 2 | 3 | 2 | 5 | 2 3 | 7 | 2 | 3 | 2 5 | 11 | 2 3 |
| omega(x) | 0 | 1 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 2 | 1 | 2 |

Sawaal `(n, k)` poochhta hai: is table ke pehle `n` columns me, aakhri row me `k` kitni baar aata hai?

**`k` zyada se zyada 7 kyun hai?** 8 alag primes wala sabse chhota number `2 · 3 · 5 · 7 · 11 · 13 · 17 · 19 = 9699690` hai, `10^6` se bahut upar. 7 wala sabse chhota `2 · 3 · 5 · 7 · 11 · 13 · 17 = 510510` hai, aur `10^6` se neeche 7 alag primes wale theek 8 numbers hain. To `k = 7` ke liye zyaadatar jawab chhote hain, aur `n < 510510` ke liye 0.

**Kya ye divisors ginne jaisa hai?** Nahi. `12` ke divisors ki ginti 6 hai (1, 2, 3, 4, 6, 12), repeats ke saath uske prime factors ki ginti 3 hai (2, 2, 3), aur uske distinct primes ki ginti 2. Ye jude hue hain (`k` distinct primes wale number ke kam se kam `2^k` divisors hote hain), par ye problem sirf aakhri wala poochhta hai.

> **Note:** Jab kisi problem me numbers ki ek hi chhoti range ke baare me bahut saare sawaal hon, to plan lagbhag hamesha wahi hai: poori range ki table ek baar nikaalo, phir har sawaal ko table lookup bana do. Yahan range `1..10^6` hai aur `5 · 10^4` tak sawaal ho sakte hain, to jo bhi har sawaal par poori range par kaam kare, wo bahut slow hai.

Hal ka dhaancha, hal jaane se pehle:

```
sieve omega(x) for all x up to 10^6 -> prefix counts per k -> each question is 1 lookup -> print q lines
```

### Input ke sawaal

- Kitne sawaal? **1 se `5 · 10^4` tak.**
- `n` kitna bada? **1 se `10^6` tak.** Range hamesha 1 se shuru hoti hai.
- `k` kya hai? **1 se 7 tak.** Kabhi 0 nahi, to humein number 1 kabhi ginna nahi padta.
- Kya sawaal dohra sakte hain ya kisi bhi kram me aa sakte hain? **Haan.** Har ek ka jawab apni line par, input ke kram me.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1.**
- Kya `n` khud shaamil hai? **Haan,** "1 se `n` tak, dono shaamil". Ye maayne rakhta hai: `(30, 3)` 1 hai kyunki 30 khud ginta hai.
- Kya jawab 0 ho sakta hai? **Haan,** jaise `(12, 3)` ya `(1, 1)`.
- Jawab kitna bada ho sakta hai? Zyada se zyada `n`, yaani zyada se zyada `10^6`. Sabse bada `(10^6, 3)` hai 379720 ke saath. `int` kaafi hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** `(10, 2)`, `(12, 1)`, `(12, 2)`, `(12, 3)` → `2`, `8`, `3`, `0`.

**Kyun ye example?** Ye upar wali table use karta hai. Isme 4, 8 aur 9 jaisi prime powers hain jo "bahut" factors wali lagti hain par unka sirf 1 distinct prime hai, aur khud 12, jiske 2 distinct primes hain par repeats ke saath 3 prime factors. Isme ek jawab 0 bhi hai.

**Example 2:** `(30, 3)` → `1`.

**Kyun ye example?** 30 3 alag primes wala pehla number hai, aur wahi `n` hai. Jo hal sirf `n` se neeche ke numbers ginta hai wo 0 print karta hai.

**Example 3:** `(2018, 2)` → ginti me `2018 = 2 · 1009` shaamil hai.

**Kyun ye example?** 1009 `√10^6 = 1000` se upar ka prime hai. Jo sieve aam "`p · p ≤ N` par ruko" copy karta hai, wo 1009 ke multiples par kabhi nahi chalta, to wo sochta hai ki 2018 ka sirf 1 prime hai. `10^6` tak ke number me bade primes zyada se zyada ek baar aate hain, par aate zaroor hain.

**Example 4:** `(97, 1)` → `35` aur `(96, 1)` → `34`.

**Kyun ye example?** 97 prime hai, to wo house 1 me hai, aur `n` ko 96 se 97 karna theek 1 jodta hai. Ye ek baar aur check karta hai ki `n` shaamil hai.

Chalo `x = 1` se shuru karte hain aur Example 1 ke liye table ki aakhri row haath se banaate hain, slow tareeke se: har number factorize karke.

- `x = 1`: koi prime nahi. 0.
- `x = 2`: prime. 1.
- `x = 3`: prime. 1.
- `x = 4 = 2 · 2`: sirf 2. 1.
- `x = 5`: prime. 1.
- `x = 6 = 2 · 3`: 2.
- `x = 7`: prime. 1.
- `x = 8 = 2 · 2 · 2`: sirf 2. 1.
- `x = 9 = 3 · 3`: sirf 3. 1.
- `x = 10 = 2 · 5`: 2.
- `x = 11`: prime. 1.
- `x = 12 = 2 · 2 · 3`: 2 aur 3. 2.

Phir `(10, 2)` pehli 10 values me 2s ginta hai: 6 aur 10, to 2. `(12, 1)` saare 12 me 1s ginta hai: 8. `(12, 2)`: 3. `(12, 3)`: koi nahi, 0.

Ab wahi row numbers ke bajaay **primes ke hisaab se** banaate hain. Sab zero se shuru karo. Prime 2 2, 4, 6, 8, 10, 12 ko divide karta hai: har ek me 1 jodo. Prime 3 3, 6, 9, 12 ko divide karta hai: 1 jodo. Prime 5: 5 aur 10. Prime 7: 7. Prime 11: 11. Ab har number me un alag primes ki ginti hai jo use divide karte hain, kyunki aise har prime ne theek 1 joda:

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| p = 2 ke baad | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |
| p = 3 ke baad | 0 | 1 | 1 | 1 | 0 | 2 | 0 | 1 | 1 | 1 | 0 | 2 |
| p = 5, 7, 11 ke baad | 0 | 1 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 2 | 1 | 2 |

Observations:

- **`omega(x)` hai "kitne primes `x` ko divide karte hain", aur har prime `p` theek apne multiples ko divide karta hai.** To har prime ke multiples par 1 jodna poori range ka `omega` bana deta hai, wahi "har `d` ke liye uske multiples par chalo" wala idea jo divisor sieve ka hai.
- **Primes raaste me hi mil jaate hain.** Jab walk `p` par pahunche aur `omega[p]` abhi bhi 0 ho, to koi chhota prime `p` ko divide nahi karta, to `p` prime hai. Ye sieve of Eratosthenes hai, "kaato" ki jagah "1 jodo" ke saath.
- **Har prime ko chalna hai, bade wale ko bhi.** Aam prime sieve `p · p` se kaatna shuru kar sakta hai aur `p ≤ √N` par ruk sakta hai, kyunki use sirf ye chahiye ki number composite hai ya nahi. Yahan hum primes ginte hain, to `2018 = 2 · 1009` jaise number ko 1009 ki walk bhi chahiye.
- **Table ke baad har sawaal ek prefix par ginti hai.** "Kitne `x ≤ n` ka `omega(x) = k` hai" indicator "`omega(x) = k`" par ek prefix sum hai. 7 possible `k` ke saath, ye 7 prefix arrays hain.

**Pehle ek galat mod.** "Prime factors ki ginti" aksar repeats ke saath sikhayi jaati hai: `12 = 2 · 2 · 3` ke 3 prime factors hain. Koi table aise banata hai ki har prime power bhi 1 jode: 2 ke multiples ko 1 milta hai, 4 ke multiples ko 1 aur, 8 ke multiples ko phir ek aur. Tab `omega(4) = 2` aur `omega(12) = 3`. Example 1 par ye 4, 9 aur 6, 10 ko house 2 me daal deta hai, aur `(10, 2)` 2 ki jagah 4 print karta hai. **Par ye galat jawab deta hai!** Statement **alag** primes poochhta hai. **Seekh: padho ki factors ki ginti repeats ke saath hai ya bina. Formulas me inke naam alag hain: distinct primes ke liye `omega(x)`, repeats ke saath `Omega(x)`.**

**Doosra galat mod.** Kisi ki ungliyon me prime sieve bas gaya hai aur wo outer loop `for p = 2; p · p ≤ N; p++` likhta hai. Composites kaatne ke liye ye sahi hai. Ginne ke liye nahi: 1000 se upar ke primes kabhi apne multiples par nahi chalte. `n ≤ 1000` wale chhote tests sab pass ho jaate hain. Phir `(2018, 2)` 2018 ko chhod deta hai, kyunki 1009 ne kabhi apna 1 nahi joda. **Seekh: badle hue kaam wale jaane-pehchaane algorithm ko badla hua loop chahiye ho sakta hai. Poochho ki original jaldi kyun rukta hai, aur kya wo wajah ab bhi sach hai.**

### Brute force

Seedha tareeka har sawaal ka jawab shuru se deta hai:

```
for each question (n, k):
    total = 0
    for x = 1 .. n:
        count the distinct primes of x by trial division up to sqrt(x)
        if that count == k: total++
    print total
```

Ye saaf taur par sahi hai: ye har `x` ke liye definition check karta hai.

Ye kitna slow hai? `10^6` tak ke 1 number ka trial division 1000 tak divisions le sakta hai, aur average me kai sau. `n = 10^6` wale 1 sawaal ke liye ye lagbhag `10^8` divisions hain. Aise `5 · 10^4` sawaalon ke saath ye lagbhag `5 · 10^12` hain. Akela ek bada sawaal bhi C++ me 1 second ki limit ka zyaadatar hissa kha jaata hai. 2000 tak ke `n` ke liye ye achha checker hai.

Barbaadi kahan hai? Har sawaal unhi numbers ke liye wahi `omega` values dobara banata hai, aur har number shuru se factorize hota hai, jabki `10^6` tak ke har number ka factorization ek saath, 1 sweep me, ek ek karke karne se bahut tez mil sakta hai.

### Optimal

Hal ke 3 hisse hain: saare `x ≤ 10^6` ke liye `omega` banao, 7 prefix counts banao, har sawaal ka jawab 1 lookup se do.

**Step 1: `omega` sieve.**

```
omega[0..M] = 0
for p = 2 .. M:
    if omega[p] == 0:            p is a prime
        for m = p, 2p, 3p, ... <= M:
            omega[m] += 1
```

Jab `omega[p] == 0` ho to `p` prime kyun hai? Agar `p` composite hota, to uska koi prime factor `r < p` hota, aur jab loop `r` par tha, wo `r, 2r, ...` par chala aur `omega[p]` me 1 joda. To `p` par abhi bhi 0 wali value ka matlab hai koi chhota prime `p` ko divide nahi karta.

Ye kitna kaam hai? Prime `p` ki andar wali walk `M / p` steps leti hai. `M` tak ke saare primes par jodne se `M · (1/2 + 1/3 + 1/5 + 1/7 + ...)` milta hai, aur `M` tak ke primes par `1/p` ka jod `ln ln M` ki tarah badhta hai, `M = 10^6` ke liye lagbhag 2.9. To lagbhag `3 · 10^6` additions. Outer loop `10^6` aur saste checks hai.

**Step 2: prefix counts.** 1 se 7 tak har `k` ke liye, `pre[k][x]` 1 se `x` tak un `y` ki ginti hai jinka `omega(y) = k`:

```
pre[k][0] = 0
pre[k][x] = pre[k][x - 1] + (omega[x] == k ? 1 : 0)
```

Ye `7 · 10^6` simple steps hain. Memory me ye 8 rows hain (row 0 use nahi hoti, taaki row number `k` ke barabar rahe) jinme `10^6 + 1` integers hain, `int` me lagbhag 32 MB, 256 MB ke bahut andar.

**Step 3: har sawaal.** `(n, k)` → `pre[k][n]`. Kyunki `pre[k][n]` `1..n` ginta hai, `n` shaamil hai. Koi subtraction nahi, kyunki har range 1 se shuru hoti hai.

Chalo Example 1 par chalte hain. Sieve ke baad `1..12` ki `omega` row `0 1 1 1 1 2 1 1 1 2 1 2` hai. Phir:

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| pre[1][x] | 0 | 1 | 2 | 3 | 4 | 4 | 5 | 6 | 7 | 7 | 8 | 8 |
| pre[2][x] | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 3 |

`(10, 2)` → `pre[2][10] = 2`. `(12, 1)` → `pre[1][12] = 8`. `(12, 2)` → `pre[2][12] = 3`. `(12, 3)` → `pre[3][12] = 0`. Saare 4 haath ki ginti se milte hain.

Aur Example 2: 30 tak `omega` sirf 30 par 3 hai, to `pre[3][29] = 0` aur `pre[3][30] = 1`. `(30, 3)` ka jawab 1 hai. Jo hal `pre[k][n - 1]` print karta hai wo yahan 0 deta hai, aur `(10, 2)` ke liye bhi 2 ki jagah 1 print karta hai, kyunki 10 khud un 2 me se ek hai.

Example 4 house 1 ka achha check hai. Number ka theek 1 distinct prime tab hota hai jab wo prime power `p^e` ho. 100 tak 25 primes hain, aur oonchi prime powers 4, 8, 16, 32, 64 (2 ki powers), 9, 27, 81 (3 ki powers), 25 (5^2) aur 49 (7^2) hain: 10 aur. To `pre[1][100] = 35`. 97 100 tak ka aakhri prime hai aur 97 aur 100 ke beech koi prime power nahi, to `pre[1][97] = 35` bhi, jabki `pre[1][96] = 34`.

**`omega` paane ka ek aur tareeka: smallest-prime-factor sieve.** Tum `spf[x]` bhi bana sakte ho (jaise `spf-factor-lines` me) aur phir `omega[x]` chhoti values se nikaal sakte ho: `p = spf[x]` aur `y = x / p` ke saath, agar `p` abhi bhi `y` ko divide kare to `omega[x] = omega[y]`, warna `omega[y] + 1`. Ye sieve ke baad har `x` par ek baar jaata hai aur wahi table deta hai. Table ko dobara use karne ki ye achhi practice hai, par "multiples par 1 jodo" wala sieve chhota aur saaf taur par sahi hai, isliye yahan hum wahi use karte hain.

**C++.**

```cpp
vector<unsigned char> omega(LIMIT + 1, 0);
for (int p = 2; p <= LIMIT; p++) {
    if (omega[p] == 0) {
        for (int m = p; m <= LIMIT; m += p) omega[m]++;
    }
}
vector<vector<int>> pre(8, vector<int>(LIMIT + 1, 0));
for (int k = 1; k <= 7; k++)
    for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k);
// each question (n, k):
int res = pre[k][n];
```

`omega` ek `vector<unsigned char>` hai: values zyada se zyada 7 hain, to har ek ke liye 1 byte kaafi hai, aur poori table 1 MB hai. `m` zyada se zyada `10^6 + p` rehta hai, jo `int` me aata hai.

**Java.**

```java
byte[] omega = new byte[LIMIT + 1];
for (int p = 2; p <= LIMIT; p++) {
    if (omega[p] == 0) {
        for (int m = p; m <= LIMIT; m += p) omega[m]++;
    }
}
int[][] pre = new int[8][LIMIT + 1];
for (int k = 1; k <= 7; k++)
    for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k ? 1 : 0);
// each question (n, k):
int res = pre[k][n];
```

Java ka `byte` signed hai, par hamari values kabhi 7 se aage nahi jaati, to `omega[m]++` safe hai. `new int[8][LIMIT + 1]` zeros se bhara aata hai, to `pre[k][0] = 0` muft me milta hai. Row 0 use nahi hoti; wo index ko `k` ke barabar rakhti hai.

**Ye sahi kyun hai?** Sieve `x` ko divide karne wale har prime `p` ke liye `omega[x]` me ek baar 1 jodta hai, aur kisi aur `p` ke liye nahi: `p` ki walk theek `p` ke multiples par jaati hai, aur `M` tak ka har prime chalta hai, kyunki har prime loop ke uske paas pahunchne par `omega[p] == 0` se pehchaana jaata hai. To `omega[x]` `x` ke distinct primes ki ginti hai. `pre[k][n]` definition se `1..n` me un `x` ki ginti hai jinka `omega(x) = k`.

**Complexity boxes.** Brute force lagbhag `O(q · n · √n)` hai. Kya precomputed `omega` ke saath har sawaal `O(n)` ho sakta hai? Haan, par `5 · 10^4 · 10^6` phir bhi `5 · 10^10` hai. Prefix counts pehle se nikaalne se har sawaal `O(1)` ho jaata hai, aur ek baar ka kharcha, lagbhag `10^7` simple steps, `q` kuch bhi ho wahi rehta hai.

## Code likho

Agar sieve aur prefixes saaf hain, to code chhota hai. Pehle sanity checks:

- Kya har prime apne multiples par chalta hai, 1000 se upar wale primes bhi?
- Kya walk khud `p` se shuru hoti hai (taaki `omega[p] = 1`), `p · p` se nahi?
- Kya `omega[p] == 0` `p` ki walk use badle **usse pehle** test hota hai?
- Kya har prime theek 1 jodta hai, har power par 1 nahi?
- Kya jawab `pre[k][n]` hai, `n` shaamil?
- Kya sawaalon ke jawab input ke kram me, har ek 1 line me, fast input aur output ke saath diye gaye?

**Walk `p` se kyun shuru hoti hai, `p · p` se kyun nahi.** Prime sieve `p · p` se kaatna shuru karta hai kyunki chhote multiples `2p, 3p, ...` chhote primes pehle hi kaat chuke hote hain. Yahan har multiple ko `p` se apna +1 chahiye, khud `p` aur `2p` ko bhi: `omega(2 · 3) = 2` ko 6 par 3 ka +1 chahiye, jabki `6 < 9`. `p · p` se shuru karna `omega(6) = 1` chhod dega.

**Brute force se milaao.** 2000 tak ke `n` ke liye trial-division wali ginti Python me kaafi tez hai. Chhote `n` wale random sawaalon par ise sieve se milaana repeats wala bug turant pakad leta hai (4 galat house me hai) aur `n - 1` wala bug bhi turant. `p · p ≤ N` wala bug sirf tab pakda jaata hai jab `n` 1000 se aage jaaye: pehla prime jo kabhi nahi chalta wo 1009 hai, to `n ≤ 1000` ke saath bug wala sieve perfect hai. 1000 se neeche rehne wale random tests use jaane denge. Isiliye hamare tests me jaan boojh kar `2018 = 2 · 1009` aur `1999` hain, aur `10^6` ke paas ke `n` wale bahut se sawaal jinme us number ka 1000 se upar ka prime factor ho.

**Python ki speed ke baare me.** Primes aur multiples par seedha Python double loop lagbhag `3 · 10^6` additions plus `10^6` checks hai, 2 second ke kareeb. Python reference 2 tricks use karta hai. Walk ke liye `omega[p::p] = omega[p::p].translate(INC)` har `p`-va byte leta hai, ek byte table `INC` se, jo har value `v` ko `v + 1` banati hai, sab me 1 jodta hai, aur unhe waapas likhta hai, sab C me. Sawaalon ke liye wo 7 prefix arrays nahi banata (7 million Python integers slow aur bade honge); wo sawaalon ko `n` se sort karta hai aur 1 se sabse bade `n` tak ek baar chalta hai, `omega` ke har naye hisse par `part.count(c)` se 7 chalti gintiyan update karta hai. Dono tricks bilkul wahi idea rakhti hain aur second ke ek hisse me khatam hoti hain. Sorting ki wajah se neeche ka Python dry run sawaalon ko badhte `n` ke kram me dekhta hai; Sample 1 pehle se usi kram me hai.

[[code-tabs]]

C++ aur Java code milte hain: `10^6` tak ke saare primes par `omega` sieve, 7 prefix arrays, aur har sawaal par 1 lookup. C version `calloc` aur `malloc` ke saath wahi hai. JavaScript `omega` ke liye `Uint8Array` aur 7 `Int32Array` prefix arrays use karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Sieve 12 tak chalta hai, sabse bada `n`; hum har prime ko apne multiples me 1 jodte dekhte hain, aur phir har sawaal ko apni ginti padhte.

[[visual:prime-houses-dry-run]]

Primes 2, 3, 5, 7 aur 11 har ek apne multiples par chalte hain, jo `1..12` ke liye `omega = 0 1 1 1 1 2 1 1 1 2 1 2` chhodta hai. Phir sawaal 2, 8, 3 aur 0 padhte hain.

**Time complexity:** sieve ke liye `O(M log log M)`, `M = 10^6` ke liye lagbhag `3 · 10^6` additions, plus prefix counts ke liye `O(7 · M)` aur har sawaal par `O(1)`: kul `O(M log log M + 7M + q)`, lagbhag `10^7` simple steps.

**Space complexity:** `omega` ke liye `O(M)` bytes aur prefix counts ke liye `O(7 · M)` integers, C++ aur Java me lagbhag 33 MB.

Dilchasp observations:

- **Sieve of Eratosthenes ek dhaancha hai, sirf prime test nahi.** "Kaato" ko "1 jodo" me badlo to `omega` milta hai; "`(1 - 1/p)` se guna karo" me badlo to Euler ka phi; "khaali ho to `p` yaad rakho" me badlo to smallest prime factor.
- **`10^6` tak ke number ke zyada se zyada 7 distinct primes hote hain,** kyunki pehle 8 primes ka product 9699690 hai. To `omega` 1 byte me aata hai.
- **Zyaadatar numbers ke 2, 3 ya 4 distinct primes hote hain.** `10^6` tak house 3 sabse bada hai 379720 ke saath, phir house 2 288726 ke saath aur house 4 208034 ke saath; house 1 (primes aur prime powers) me 78734 hain.
- **Prefix counts "`n` tak kitne" ka jawab `O(1)` me dete hain** kisi bhi property ke liye jo tum har number ke liye nikaal sako.
- **Sieve ka jaldi rukna uske kaam se bandha optimisation hai.** Ginne ke liye use hatna hoga.

Humne kaise test kiya:

- Brute force ne, har `x` ko trial-divide karke, 2000 tak ke `n` wala har test check kiya.
- Prime powers 4, 8, 16 aur 12 jaise numbers repeats ke saath ginna pakadte hain.
- Theek `k` distinct primes wala `n` (30, 97, 1999, aur random wale) `pre[k][n - 1]` pakadta hai.
- `2018 = 2 · 1009` aur 1000 se upar ke prime factor wale `10^6` ke paas ke bahut se `n` `p · p ≤ N` par rukne wala sieve pakadte hain.
- 510510 aur 930930 ke aas paas `k = 7` wale sawaal sabse durlabh house check karte hain, aur `n` tak ke kisi bhi `omega` se bada `k` 0 deta hai.
- `10^6` ke paas ke `n` wale `5 · 10^4` sawaal har sawaal par factorization ko bahut slow bana dete hain.

Aam galtiyan:

- Prime factors ko repeats ke saath ginna.
- `n` tak ki jagah `n` se neeche ki ginti print karna.
- Outer sieve loop ko `p · p ≤ N` par rokna, ya walk `p · p` se shuru karna.
- `p · p` se shuru hone wale prime sieve ka `composite[]` array dobara use karna: wo batata hai kaunse numbers prime hain, par gintiyan phir bhi har multiple par chal kar hi aani chahiye.
- Har sawaal par kuch bhi dobara banana.

Is chapter ke related problems: `prime-count-queries` (wahi plan 1 property, "prime hai", aur 1 prefix array ke saath), `spf-factor-lines` (ek sieve jo smallest prime factor rakhta hai, har factorization print karne ke liye) aur `square-product-pairs` (us factorization se numbers ko unke square-free part me chhota karna).

Interview follow-ups:

- **Agar sawaal ranges `[l, r]` hon to?** `pre[k][r] - pre[k][l - 1]` se jawab do. Prefix arrays pehle se ise support karte hain.
- **Agar `k` repeats ke saath prime factors gine, `Omega(x)`?** Har prime power ke liye 1 jodo: `p` ke multiples par chalo, phir `p^2`, `p^3`, ... ke. `x ≤ 10^6` ke liye values 19 tak ja sakti hain (`2^19` ke liye), to prefix arrays ko 20 rows chahiye, ya offline jawab do.
- **Agar memory tight ho to?** 7 prefix arrays mat rakho. Saare sawaal padho, unhe `n` se sort karo, aur `x` ko 1 se sabse bade `n` tak ek baar chalao, 7 chalti gintiyan rakhte hue, jaise Python reference karta hai. Isme sirf `omega` bytes chahiye.
- **Agar `n` `10^7` tak jaaye to?** Wahi sieve chalta hai, lagbhag `3 · 10^7` additions aur `omega` ke liye 10 MB ke saath; prefix counts `int` me 280 MB honge, to uski jagah offline sweep use karo.
- **Agar `x` ke distinct primes ki ginti ki jagah unka jod chahiye ho to?** Walk me 1 ki jagah `p` jodo; tab values ko 32-bit type chahiye.

- **Agar sawaal ho "kitne `x ≤ n` ke kam se kam `k` distinct primes hain"?** "`omega(x) ≥ k`" ke prefix counts banao, ya `pre[k][n] + pre[k + 1][n] + ... + pre[7][n]` jodo, har sawaal par zyada se zyada 7 lookups.

**Revision card:** `omega` sieve: `p = 2..M` ke liye, agar `omega[p] == 0` to `omega[p], omega[2p], ...` me 1 jodo; har prime chalta hai, khud `p` se; `k = 1..7` ke liye `pre[k][x] = pre[k][x - 1] + (omega[x] == k)`; jawab `pre[k][n]`; `O(M log log M + 7M + q)`.

**Jab bahut saare sawaal numbers ki ek hi range ke baare me hon, to sieve ka kaam badal kar wo property sab ke liye ek saath nikaalo jo tumhe chahiye, aur prefix counts ko har sawaal ka jawab 1 step me dene do.**
