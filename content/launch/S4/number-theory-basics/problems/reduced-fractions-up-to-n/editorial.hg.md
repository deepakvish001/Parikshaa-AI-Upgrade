## Samasya

**`n` ki `q` values di hain, har ek 10^6 tak. Har ek ke liye print karo ki `1 ≤ a < b ≤ n` wale kitne fractions `a/b` lowest terms me hain, yaani unka `gcd(a, b) = 1` hai.**

```
Input:
3
6
1
4

Output:
11
0
5
```

`n = 4` ke liye cards `1/2, 1/3, 2/3, 1/4, 3/4` hain. `2/4` nahi hai kyunki wo `1/2` ke barabar hai. Ye 5 hain. `n = 6` ke liye hum `1/5, 2/5, 3/5, 4/5` aur `1/6, 5/6` jodte hain, to 11. `n = 1` ke liye koi fraction hi nahi.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki hum kya gin rahe hain, aur limits ise precompute wali problem kyun banaati hain.

Ek card ek joda `(a, b)` hai jahan `1 ≤ a < b ≤ n` aur `gcd(a, b) = 1`. Har aisa joda 0 aur 1 ke beech ka ek alag number hai, aur 0 aur 1 ke beech ka har fraction jiska neeche wala number zyada se zyada `n` hai, apne lowest roop me theek ek baar aata hai. To hum **jode ginte hain, dohraai hui values nahi**.

Wo details jo output tay karti hain:

- **`a < b` strictly.** `1/1` card nahi hai. `0/b` bhi card nahi, kyunki `a ≥ 1`.
- **Lowest terms matlab `gcd(a, b) = 1`.** `2/4`, `3/6`, `4/6` cards nahi hain.
- **Kai sawaal ek hi kaam share karte hain.** `n` ka jawab `n - 1` ka jawab plus wo cards hai jinka neeche wala number theek `n` hai.
- **Jawab bade hain.** Lagbhag 0.3 · `n^2`, jo `n = 10^6` ke liye lagbhag 3 · 10^11 hai.

Hal ka dhaancha, hal jaanne se pehle:

```
for every b up to max n: count tops a < b with gcd 1 -> running totals -> each query reads 1 total
```

> **Note:** S1 aur S2 me tum ye ginti 1 chhote `n` ke liye dekh chuke ho (problems `coprime-pairs-count` aur `coprime-pairs-up-to-n`, `n ≤ 2000` ke saath), jahan har jode ko gcd se check karna theek hai. Yahan `n` 10^6 tak jaata hai aur 5 · 10^4 tak sawaal hain. Jab limits aise badhti hain, to sawaal "kaise ginu?" nahi rehta balki "kaunsi table ek baar banaun?"

### Input ke baare me sawaal

- Kitne sawaal? **1 se 5 · 10^4 tak.**
- `n` kitna bada? **1 se 10^6 tak.**
- Kya `n` 1 ho sakta hai? **Haan,** aur jawab 0 hai.
- Kya same `n` dohra sakta hai, ya kisi bhi order me aa sakta hai? **Haan.** Har sawaal ka jawab alag se diya jaata hai.

### Output ke baare me sawaal

- Ek jawab kitna bada ho sakta hai? **`n = 10^6` ke liye 303963552391,** 2^31 - 1 se bahut upar, to 64-bit type chahiye.
- Kya jawab 0 ho sakta hai? **Haan,** sirf `n = 1` ke liye.
- Kya kai output sahi ho sakte hain? **Nahi.** Har jawab ek ginti hai.

Chhote sawaal, par ye type, khaas case aur plan tay karte hain: 1 table, kai lookups.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 6, 1, 4` → `11, 0, 5`.

**Kyun ye example?** Ye itna chhota hai ki har card list ho jaaye, aur isme `n = 1` hai, jiska koi card nahi. Ye bade `n` ke baad chhota `n` bhi poochhta hai, jiska jawab table turant de deti hai.

**Example 2:** `n = 10, 100, 2` → `31, 3043, 1`.

**Kyun ye example?** Ye badhat dikhata hai: 10 ke liye 31 cards, 100 ke liye 3043, to lagbhag 0.3 · `n^2`. `n = 10^6` par ye dar lagbhag 3 · 10^11 deti hai, 64 bits ka saaf ishaara.

**Example 3:** `n = 12, 13` → `45, 57`.

**Kyun ye example?** 13 prime hai, to 1 se 12 tak ka har upar wala number usse coprime hai: 12 se 13 par jaane se theek 12 cards judte hain. Ye pehla ishaara hai ki har neeche wale number ki ginti uske primes par tiki hai.

Chalo Example 1 par index 0 se shuru karte hain aur cards ko unke neeche wale number `b` se group karte hain:

- `b = 2`: upar 1. `1/2`. **1 card.**
- `b = 3`: upar 1, 2. Dono 3 se coprime. **2 cards.**
- `b = 4`: upar 1, 2, 3. 2 4 ke saath factor 2 share karta hai. **2 cards** (`1/4, 3/4`).
- `b = 5`: upar 1 se 4, sab prime 5 se coprime. **4 cards.**
- `b = 6`: upar 1 se 5. 2, 3 aur 4 6 ke saath factor share karte hain. **2 cards** (`1/6, 5/6`).

Running totals: 1, 3, 5, 9, 11. To `n = 4` 5 deta hai, `n = 6` 11 deta hai, aur `n = 1` 0 deta hai, kisi bhi neeche wale number se pehle.

Neeche wale `b` ke upar wale numbers ki ginti ka ek naam hai: **Euler ka phi**, `phi(b)` = `1..b` me kitne `a` ka `gcd(a, b) = 1` hai. (`b ≥ 2` ke liye upar `a = b` kabhi coprime nahi hota, to "`1..b` me" aur "`1..b-1` me" same ginti dete hain.) To:

```
answer(n) = phi(2) + phi(3) + ... + phi(n)
```

Observations:

- **Jawab phi ka prefix sum hai.** `pre[b] = pre[b - 1] + phi[b]` ek baar banao aur har sawaal 1 lookup hai.
- **Prime `p` ka phi `p - 1` hai.** Har chhota upar wala number usse coprime hai, jaisa Example 3 dikhata hai.
- **phi sirf `b` ke alag primes par tika hai:** `phi(b) = b · (1 - 1/p1) · (1 - 1/p2) · ...`, `b` ke alag primes `p_i` par. 6 ke liye: `6 · (1/2) · (2/3) = 2`. 4 ke liye: `4 · (1/2) = 2`. Har prime upar wale numbers ka `1/p` hissa, apne multiples, "hata" deta hai.
- **phi(1) = 1,** kyunki `gcd(1, 1) = 1`, par `1/1` card nahi. To sum `b = 2` se shuru hota hai.

### Brute force

Seedha tareeka har neeche wale number ko gcds se ginta hai:

```
for b = 2 to N:
    c = 0
    for a = 1 to b - 1:
        if gcd(a, b) == 1: c = c + 1
    pre[b] = pre[b - 1] + c
answer each n with pre[n]
```

Ye saaf taur par sahi hai, aur table ke saath pehle se har sawaal ka jawab O(1) me deta hai. Dikkat table banane me hai: lagbhag `N^2 / 2` gcds. `N = 10^6` ke liye ye **5 · 10^11 gcds** hain, har ek kuch darjan kadam. Table ke bina aur bura: 5 · 10^4 sawaal, har ek 5 · 10^11 tak jode phir se ginta hai. Yahi hamara `brute.py` hai, sirf chhote tests par chalta hai.

Beech ka tareeka har `b` ka `phi(b)` uske prime factors se nikaalta hai, sqrt(`b`) tak trial division se. Ye `N = 10^6` ke liye lagbhag `N · sqrt(N) = 10^9` kadam hai: behtar, par phir bhi bahut dheema, khaas kar Python me.

> **Note:** Jab phi jaisa function `N` tak har number ke liye jaanna ho, to use number dar number mat nikaalo. Loop palat do: har prime `p` ke liye uske saare multiples par ek baar jao aur `p` jo unke saath karta hai wo laagu karo. Yahi sieve hai, aur iski keemat `N/2 + N/3 + N/5 + ...` hai, lagbhag `N log log N` kadam.

### Optimal

Formula `phi(b) = b · (1 - 1/p1) · (1 - 1/p2) · ...` batata hai ki har prime kya karta hai: wo apne har multiple ko `(1 - 1/p)` se multiply karta hai. To:

```
phi[b] = b for every b
for p = 2 to N:
    if phi[p] == p:          // nobody touched p, so p is a prime
        for m = p, 2p, 3p, ... <= N:
            phi[m] -= phi[m] / p
```

`phi[m] -= phi[m] / p` integers me likha hua "`(1 - 1/p)` se multiply" hai.

Do sawaal ise pakka karte hain.

**`phi[p] == p` ka matlab "prime" kyun hai?** Composite `p` ka ek chhota prime factor `r` hota hai, aur jab loop ne `r` ko sambhala, usne `phi[p]` ko kuch chhota bana diya. Prime `p` ka koi chhota prime factor nahi, to use kisi ne nahi chhua, aur `phi[p]` abhi bhi `p` hai. Jab hum us tak pahunchte hain, hum `phi[p] = p - p / p = p - 1` bhi set karte hain, jo sahi hai.

**`phi[m] / p` exact division kyun hai?** Jab prime `p` `m` tak pahunchta hai, `phi[m]` `m` hai jo `m` ke har chhote prime `r` ke liye `(1 - 1/r) = (r - 1)/r` se multiply hua. To `phi[m] = (m / R) · P`, jahan `R` un chhote primes ka product hai aur `P` numbers `r - 1` ka product. `p` `m` ko divide karta hai par un `r` me se nahi hai, to `p` abhi bhi `m / R` ko divide karta hai, aur isliye `phi[m]` ko. Kabhi rounding nahi hoti.

Chalo Example 1 ko `N = 6` ke saath chalaate hain. Shuruaat: `phi = 0 1 2 3 4 5 6`.

- `p = 2`: `phi[2] = 2`, ek prime. Multiples 2, 4, 6: `phi[2] = 2 - 1 = 1`, `phi[4] = 4 - 2 = 2`, `phi[6] = 6 - 3 = 3`.
- `p = 3`: `phi[3] = 3`, ek prime. Multiples 3, 6: `phi[3] = 3 - 1 = 2`, `phi[6] = 3 - 1 = 2`.
- `p = 4`: `phi[4] = 2`, 4 nahi, to prime nahi. Chhodo.
- `p = 5`: ek prime. `phi[5] = 4`.
- `p = 6`: `phi[6] = 2`, 6 nahi. Chhodo.

Ab `phi[2..6] = 1 2 2 4 2`, hamari haath wali ginti jaisa.

Chalo 3 primes wale 1 number ko bhi sieve me follow karte hain, kyunki galtiyan wahin chhupti hain. `m = 30 = 2 · 3 · 5` lo. Ye 30 se shuru hota hai. Prime 2 `30 / 2 = 15` hatata hai: 15 bache. Prime 3 `15 / 3 = 5` hatata hai: 10 bache. Prime 5 `10 / 5 = 2` hatata hai: 8 bache. Aur formula maanta hai: `30 · (1/2) · (2/3) · (4/5) = 8`. Tum haath se bhi check kar sakte ho: 30 se coprime upar wale numbers 1, 7, 11, 13, 17, 19, 23 aur 29 hain, yaani 8. Har prime ne **jo abhi bacha tha** uska apna hissa hataaya, to koi upar wala number do baar nahi hata. Raste ka har division (15 ko 3 se, 10 ko 5 se) exact tha, jaisa upar wale tark ne vaada kiya tha. `b = 2` se prefix sums: `pre[2..6] = 1 3 5 9 11`, `pre[0] = pre[1] = 0` ke saath. Sawaal 6, 1 aur 4 11, 0 aur 5 padhte hain.

**Ye sahi kyun hai?** Sieve ke baad `phi[b]` `b` ke har alag prime `p` ke liye theek ek baar `(1 - 1/p)` se multiply hua hai (`p` ke multiples wala loop `b` par ek baar jaata hai), aur kisi doosre prime ke liye kabhi nahi. To wo `b · (1 - 1/p1) · (1 - 1/p2) · ...` ke barabar hai, jo `phi(b)` hai. `b = 2` se prefix sum 2 se `n` tak ke har neeche wale number ke cards jodta hai, jo jawab hai.

Total kitna bada hota hai? `n` tak phi ka sum `3 · n^2 / pi^2` ke kareeb hai, lagbhag `0.304 · n^2`. `n = 10^6` ke liye ye 303963552391 hai. Ye 2^31 - 1 = 2147483647 ko `n = 84053` par hi paar kar jaata hai. Har `phi[b]` 10^6 se neeche hai aur `int` me fit hota hai, par running total 64-bit hona chahiye.

Ab lalchaane wale galat mod.

Pehla `b = 1` se jodna hai. phi 1 ke liye bhi defined hai, `phi(1) = 1`, aur loop `for b = 1 to N` natural lagta hai. **Par ye galat jawab deta hai!** Har jawab 1 zyada ho jaata hai: `n = 1` 1 print karta hai, jaise `1/1` card ho. Sabak: sabse chhota input haath se check karo. `n = 1` ke saath shart `1 ≤ a < b ≤ 1` ka koi hal nahi, to jawab 0 hona chahiye.

Doosra update `phi[m] -= m / p` hai. Ye wahi idea lagta hai, "`p` ke multiples hatao". Prime power ke liye ye chalta bhi hai: `phi(4) = 4 - 4/2 = 2`. Par 6 ke liye ye prime 2 ke liye `6/2 = 3` hatata hai aur phir prime 3 ke liye `6/3 = 2`, aur deta hai `6 - 3 - 2 = 1`. 30 par ye aur saaf hai: `30 - 15 - 10 - 6 = -1`, ek negative ginti. Asli value 2 hai: number 6 khud 2 aur 3 dono ka multiple hai, aur do baar hataaya gaya. `phi[m] / p` use karna, "jo bacha uska 1/p", theek wahi hai jo har upar wale number ko ek baar hatata hai.

Teesra `int` total hai. Saare chhote tests pass hote hain, aur `n = 84052` bhi 2147434363 ke saath. `n = 84053` par total 2147518415 hai, aur 32-bit `int` negative number me wrap ho jaata hai. Java me ye chupchaap galat jawab hai; C++ me undefined behaviour.

**C++: phi sieve, phir 64-bit prefix sums.**

```cpp
vector<int> phi(N + 1);
for (int b = 0; b <= N; b++) phi[b] = b;
for (int p = 2; p <= N; p++)
    if (phi[p] == p)
        for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
vector<long long> pre(N + 1, 0);
for (int b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
for (int n : ns) cout << pre[n] << "\n";
```

`N` input ka sabse bada `n` hai, to chhote `n` wala test chhoti table banata hai. `phi` me 10^6 se neeche ki values hain, to wahan `int` kaafi hai; `pre` `long long` hai.

**Java: wahi `int[]` aur `long[]` ke saath.**

```java
int[] phi = new int[N + 1];
for (int b = 0; b <= N; b++) phi[b] = b;
for (int p = 2; p <= N; p++)
    if (phi[p] == p)
        for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
long[] pre = new long[N + 1];
for (int b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
StringBuilder out = new StringBuilder();
for (int n : ns) out.append(pre[n]).append('\n');
System.out.print(out);
```

10^6 entries ke 2 arrays lagbhag 4 MB aur 8 MB lete hain. 5 · 10^4 jawabon ke saath 1 `StringBuilder` banakar ek baar print karna `println` ki 5 · 10^4 calls se kaafi tez hai.

## Code likho

Agar sieve saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya table input ke sabse bade `n` tak pahunchti hai?
- Kya update `phi[m] -= phi[m] / p` hai, `phi[m]` ke saath, `m` nahi?
- Kya prefix sums `b = 2` se shuru hote hain, `pre[0] = pre[1] = 0` ke saath?
- Kya `pre` 64-bit hai?
- Kya saare jawab jama karke ek saath print hote hain?

[[code-tabs]]

Saare 5 programs pehle har sawaal padhte hain, sieve se sabse bade `n` tak phi banate hain, `b = 2` se 64 bits me prefix sums lete hain, aur har sawaal ka jawab 1 lookup se dete hain. JavaScript me `phi` ek `Int32Array` hai, aur `phi[m] / p` exact division hai (upar dikhaaya), to floating-point result poora number hai aur use `Int32Array` me wapas rakhna exact rehta hai. Totals 2^53 se neeche rehte hain, to `Float64Array` unhe exact rakhta hai. Python program wahi sieve seedhi lists me chalata hai aur 10^6 lagbhag 1 second me khatam karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise totals badhte hain aur sawaal unhe padhte hain.

[[visual:phi-total-dry-run]]

Sieve `phi(2..6) = 1, 2, 2, 4, 2` deta hai. Totals 1, 3, 5, 9, 11 hain. Sawaal 6 11 padhta hai, sawaal 1 `pre[1] = 0` padhta hai, aur sawaal 4 5 padhta hai.

**Time complexity:** O(N log log N + q), jahan `N` sabse bada `n` hai. Sieve har prime `p` ke liye `N/p` multiples par jaata hai, aur `N · (1/2 + 1/3 + 1/5 + ...)` lagbhag `N log log N` hai, `N = 10^6` ke liye 3 · 10^6 kadmon se kam. Prefix sums `N` kadam hain aur har sawaal 1 lookup.

**Space complexity:** `phi` aur `pre` ke liye O(N).

Dilchasp observations:

- **Jodon ko unke bade sadasya se ginna 2D ginti ko 1D function ke sum me badal deta hai.** Yahan wo function phi hai.
- **Prime ke liye phi(p) = p - 1,** aur aam taur par `phi(b) = b · (1 - 1/p1) · (1 - 1/p2) · ...`.
- **Sieve primes muft me dhoondh leta hai:** bina chhua `phi[p] == p` ek prime batata hai.
- **`phi[m] / p` hamesha exact hai** jab primes badhte kram me sambhale jaayein.
- **Total lagbhag 0.304 · `n^2` hai,** to `int` `n = 84053` se fail hota hai.

Humne kaise test kiya:

- Har chhota test us brute force se check hua jo har jode ke gcds ginta hai.
- `n = 1` aur `n = 2` sum ki shuruaat check karte hain.
- `n = 84052` aur `n = 84053` 2^31 - 1 ke dono taraf baithte hain, aur `n = 10^6` sabse bada jawab deta hai.
- Kai alag primes wale numbers, jaise 6, 30 aur 210, update `phi[m] -= m / p` ko pakadte hain.
- Primes, 2 ki powers aur dohraaye ya ghatte `n` table aur lookups check karte hain.
- 10^6 ke paas ke 5 · 10^4 sawaal input aur output ki speed check karte hain.

Aam galtiyan:

- Sum `b = 1` se shuru karna, to `n = 1` 1 print karta hai.
- `phi[m] -= phi[m] / p` ki jagah `phi[m] -= m / p`.
- `int` total.
- Har sawaal ke liye table phir se banana.
- Bade `n` ke liye `gcd(a, b) = 1` jode dar jode ginna.

Is chapter ke related problems: `divisor-count-and-sum` (divisors ki ginti aur sum ke liye wahi "multiples par chalo" idea), `prime-count-queries` (ek sieve plus prefix counts) aur `spf-factor-lines` (smallest prime factor sieve, phi paane ka ek aur tareeka).

Interview follow-ups:

- **Agar `n` 10^9 tak jaaye?** Table fit nahi hoti. Aise methods hain jo `n` tak phi ka sum lagbhag `n^(2/3)` kadmon me nikaalte hain, bahut aage ka topic.
- **`1 ≤ a, b ≤ n` aur `gcd(a, b) = 1` wale kitne jode `(a, b)`, order maayne rakhta hai?** `2 · answer(n) + 1`: har card `a/b` `(a, b)` aur `(b, a)` deta hai, aur `(1, 1)` extra joda hai.
- **Kya phi smallest-prime-factor sieve se ban sakta hai?** Haan: agar `p` `b` ka sabse chhota prime hai aur `c = b / p`, to `phi(b) = phi(c) · p` jab `p` `c` ko divide kare, aur warna `phi(c) · (p - 1)`. Ye `b` par 1 pass hai.
- **Badhte kram me `k`-th fraction kaunsa hai?** Ye Farey sequence hai, aur iske liye ek counting function plus binary search chahiye, aage ka topic.

**Revision card:** answer(`n`) = `phi(2) + ... + phi(n)`; sieve: `phi[b] = b`, har `p` jiske liye `phi[p] == p`, har multiple `m` ke liye `phi[m] -= phi[m] / p`; `b = 2` se 64 bits me `pre`; har query `pre[n]` hai.

**Jab kai sawaal `n` tak ki ginti poochhein, har number ki ginti ek baar sieve karo, ek baar jodo, aur har sawaal ko ek lookup banne do.**
