## Samasya

**Har prime km stone par ek dhaba hai. `q` trip lengths `n ≤ 10^6` me se har ek ke liye, 2 padosi primes ke beech sabse bada gap dhoondho jo dono `≤ n` hon, aur wo pehli jodi jiska ye gap hai. Agar `≤ n` wale primes 2 se kam hain, to `-1` print karo.**

```
Input:
4
10
30
3
12

Output:
2 3 5
6 23 29
1 2 3
4 7 11
```

30 tak ke primes `2 3 5 7 11 13 17 19 23 29` hain. Padosiyon ke beech gaps `1 2 2 4 2 4 2 4 6` hain. Km 10 tak ki trip ke liye sirf `2 3 5 7` gine jaate hain, unke gaps `1 2 2` hain, aur 2 ka pehla gap 3 aur 5 ke beech hai. Km 30 ke liye 23 aur 29 ke beech ka gap 6 sabse bada hai. Km 3 ke liye sirf 2 aur 3 gine jaate hain. Km 12 ke liye 7 aur 11 ke beech ka gap 4 sabse bada hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki kaunsi jodiyan ginti me aati hain aur "pehli" ka matlab kya hai.

Km `n` tak ki trip ke liye jodi tab ginti me aati hai jab **dono** dhabe km `n` ya usse pehle hon, aur wo **padosi** hon: unke beech koi prime nahi. To `n = 12` ke liye jodiyan `(2, 3), (3, 5), (5, 7), (7, 11)` hain. Jodi `(11, 13)` nahi gini jaati, kyunki 13 km 12 ke baad hai. Jodi `(7, 13)` kabhi nahi gini jaati, kyunki 11 unke beech hai.

Wo details jo output tay karti hain:

- **Gap `r - p` hai,** km me doori. 7 aur 11 ke beech gap 4 hai, jabki unke beech strictly sirf 3 numbers (8, 9, 10) hain.
- **Tie km 1 ke sabse paas wali jodi ko jaata hai.** Km 20 tak gap 4 `(7, 11)` par aur `(13, 17)` par aata hai. Hum `4 7 11` print karte hain.
- **`n` khud ginti me hai.** `n = 11` ke liye km 11 ka dhaba trip par hai, to jodi `(7, 11)` gini jaati hai aur jawab `4 7 11` hai. `n = 10` ke liye ye `2 3 5` hai.
- **1 prime nahi hai.** `n = 2` ke liye akela prime 2 hai, to koi jodi nahi: `-1`. `n = 3` ke liye pehli jodi `(2, 3)` hai, kabhi `(1, 2)` nahi.

Solution ka dhaancha, use jaanne se pehle:

```
read all questions -> know which km stones are prime -> for each n: best gap among pairs <= n -> print
```

> **Note:** "`n` tak" aur "`n` se neeche" theek tab alag hain jab `n` prime ho. Yahan `n` ka jawab sirf prime `n` par badal sakta hai, to off-by-one theek wahin dikhta hai.

### Input ke baare me sawaal

- Kitne sawaal? **5 · 10^4 tak.**
- `n` kitna bada? **1 se 10^6 tak.** 10^6 tak 78498 primes hain.
- Kya same `n` do baar poochha ja sakta hai? **Haan,** aur use same jawab milta hai.

### Output ke baare me sawaal

- Kya jawab na ho, aisa ho sakta hai? **Haan,** `n = 1` aur `n = 2` ke liye: `-1` print karo.
- Numbers kitne bade hain? **Chhote:** 10^6 tak sabse bada gap 114 hai, 492113 aur 492227 ke beech. `int` kaafi hai.
- Kya jawab unique hai? **Haan.** Tie ka rule jodi tay karta hai.

Ab task samajh aa gaya. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** sawaal `10 30 3 12` → `2 3 5`, `6 23 29`, `1 2 3`, `4 7 11`.

**Kyun ye example?** Isme ek tie hai (`n = 10` ke liye `(3, 5)` aur `(5, 7)` par gaps `2`), ek sawaal theek us prime par jo record band karta hai (`n = 3`), aur sawaal order me nahi hain, to koi jawab pichhle wale se bas "aage" nahi badh sakta.

**Example 2:** `1 2 100` → `-1`, `-1`, `8 89 97`.

**Kyun ye example?** 2 sawaal jinka jawab nahi hai, aur ek bada case jahan record gap 8, 97 par band hota hai.

**Example 3:** `20 1000000` → `4 7 11`, `114 492113 492227`.

**Kyun ye example?** `n = 20` me gap 4 wali 2 jodiyon ka tie hai. `n = 10^6` sabse lambi trip hai, to ye poore size par sieve check karta hai.

Example 1 par index 0 se shuru karte hain aur primes ko unke gaps ke saath likhte hain:

```
prime:  2  3  5  7  11  13  17  19  23  29
gap:       1  2  2   4   2   4   2   4   6
```

Ab ab tak ka record left se right padho: 3 ke baad wo `(2, 3)` par 1 hai, 5 ke baad `(3, 5)` par 2, 7 ke baad 2 hi rehta hai (tie, to pehli jodi rehti hai), 11 ke baad `(7, 11)` par 4, 13, 17, 19 aur 23 ke baad 4 hi rehta hai, 29 ke baad `(23, 29)` par 6.

To kisi bhi `n` ka jawab hai "aakhri prime `≤ n` ke baad ka record". `n = 12` ke liye aakhri prime 11 hai, aur 11 ke baad ka record `4 7 11` hai. `n = 30` ke liye aakhri prime 29 hai, record `6 23 29`.

Observations:

- **Jawab sirf `≤ n` wale primes par depend karta hai,** aur `n` badhne ke saath badhta hai: ye ek running maximum hai.
- **Jawab sirf prime `n` par badalta hai,** aur sirf tab jab wo prime pichhle har gap se bada gap band kare. 10^6 tak ye sirf 18 baar hota hai.
- **Har sawaal primes ki ek hi list ke baare me poochhta hai,** bas alag jagah se kaati hui. To primes ek baar dhoondhne chahiye, har sawaal par nahi.
- **Tie record ko nahi badalna chahiye.** Record sirf strictly bade gap par hilta hai.

### Brute force

Seedha tareeka har sawaal ko alag se hal karta hai:

```
for each question n:
    sieve 2..n, list the primes
    best = none
    for each neighbouring pair (p, r) in order:
        if best is none or r - p > best.gap: best = (r - p, p, r)
    print best, or -1
```

Ye saaf taur par sahi hai: ye theek `≤ n` wale primes list karta hai, har padosi jodi ko left se right dekhta hai, aur sirf bade gap par badalta hai. Hamara `brute.py` theek yahi karta hai.

Ye kitna slow hai? `n` tak sieve me lagbhag `n · log log n` kadam lagte hain, `n = 10^6` ke liye lagbhag `3 · 10^6`. 5 · 10^4 sawaalon ke saath ye lagbhag **`1.5 · 10^11` kadam** hai. Ye minutes hai, 1 second nahi. Har sawaal par trial division aur bhi bura hoga. Brute force wahi kaam baar baar dohraata hai: 10^6 tak ke primes sawaalon ke beech nahi badalte.

> **Note:** Jab kai sawaal numbers ki ek hi fixed range ke baare me poochhein, to mehenga kaam poori range ke liye ek baar karo, aur har mumkin sawaal ka jawab store kar lo. Ye is chapter ka "pehle precompute, phir lookup" pattern hai.

### Optimal

2 kadam: **1 sieve, phir prefix maximum ke saath 1 walk.**

**Kadam 1: sieve.** `N` ko sawaalon me sabse bada `n` maano. 2 se `N` tak har number ko prime mark karo, phir har prime `p` ke liye jahan `p · p ≤ N`, `p · p, p · p + p, p · p + 2p, ...` ko kaato. Kaatna `p · p` se shuru hota hai kyunki `k < p` wala chhota multiple `k · p` pehle hi `k` ke prime factor ne kaat diya tha. Jo marked bache wo theek primes hain. Kharcha lagbhag `N · log log N` hai, `N = 10^6` ke liye kuch million kadam.

**Kadam 2: walk.** `x = 2, 3, ..., N` par chalo aur 3 values rakho: `last`, aakhri dekha prime; `best`, ab tak ka sabse bada gap; aur `best_from`, us pehli jodi ka chhota prime jo `best` tak pahunchi. Jab `x` prime ho aur `last > 0`, uska gap `x - last` hai; agar wo `best` se **strictly** bada hai, to `best = x - last` aur `best_from = last` set karo. Phir `last = x`. Har `x` par, prime ho ya na ho, `gap_at[x] = best` aur `from_at[x] = best_from` store karo.

Ab sawaal `n` ka jawab 1 lookup hai: agar `gap_at[n] = 0` hai, to `≤ n` wale primes 2 se kam hain, to `-1` print karo; warna `gap_at[n]`, `from_at[n]` aur `from_at[n] + gap_at[n]` print karo. Right wala prime store nahi hota, kyunki wo `p + g` hai.

**Ye sahi kyun hai?** Jab tak walk `gap_at[x]` store karti hai, wo har `≤ x` prime aur unke beech ki har padosi jodi order me dekh chuki hoti hai. `best` unke gaps me sabse bada hai, aur kyunki wo sirf strictly bade gap par badalta hai, `best_from` us gap wali pehli jodi ka hai. Ye theek `n = x` ka jawab hai, 2 se `N` tak har `x` ke liye. `x = 0` aur `x = 1` ke liye arrays 0 rehte hain, jo bhi `-1` print karta hai.

Example 1 par `N = 30` ke saath chalte hain:

- `x = 2`: prime, par `last = 0`, to abhi koi gap nahi. `last = 2`.
- `x = 3`: prime, gap `3 - 2 = 1 > 0`: record `best = 1`, `best_from = 2`.
- `x = 5`: gap 2 > 1: record `best = 2`, `best_from = 3`.
- `x = 7`: gap 2, bada nahi: koi badlaav nahi.
- `x = 11`: gap 4 > 2: record `best = 4`, `best_from = 7`.
- `x = 13` se `23`: gaps 2, 4, 2, 4: koi badlaav nahi.
- `x = 29`: gap 6 > 4: record `best = 6`, `best_from = 23`.

Stored values: `gap_at[10] = 2, from_at[10] = 3`; `gap_at[30] = 6, from_at[30] = 23`; `gap_at[3] = 1, from_at[3] = 2`; `gap_at[12] = 4, from_at[12] = 7`. Hum `2 3 5`, `6 23 29`, `1 2 3`, `4 7 11` print karte hain.

Ab lalchaane wale galat mod.

Pehla hai `>` ki jagah `>=`. Dono sabse bada gap dhoondhte hain, to ye bekhatra lagta hai. **Par ye galat jawab deta hai!** `n = 10` ke liye `>=` jodi `(5, 7)` ko `(3, 5)` ke saath tie me aage aane deta hai, aur ye `2 5 7` print karta hai. Statement km 1 ke sabse paas wali jodi maangta hai. Jab samasya me tie ka rule ho, to comparison jawab ka hissa hai.

Doosra hai jawab `n - 1` par padhna, jo tab hota hai jab tum "`n` se neeche ke primes" sochte ho. `n = 11` ke liye ye 10 ke baad ka record `2 3 5` padhta hai, aur jodi `(7, 11)` chhoot jaati hai jo theek trip ke ant par khatam hoti hai. Statement kehta hai "km `n` ya usse pehle", to index `n` hai.

Teesra hai bhoolna ki 1 prime nahi hai. Jo sieve har box ko "prime" mark karke shuru hota hai, use boxes 0 aur 1 haath se saaf karne honge. Agar 1 marked reh gaya, to walk gap 1 wali "jodi" `(1, 2)` dekhti hai, aur `n = 2`, `-1` ki jagah `1 1 2` print karta hai.

Chautha hai gap ko 2 primes ke strictly beech ke numbers se naapna, `r - p - 1`. 7 aur 11 ke beech ye 3 deta hai. Statement safar ko `r - p` km define karta hai, to gap 4 hai. Code karne se pehle dobara padho ki kya naapa ja raha hai.

**C++: `vector<char>` sieve, phir walk.**

```cpp
vector<char> isP(N + 1, 1);
isP[0] = isP[1] = 0;
for (long long p = 2; p * p <= N; p++)
    if (isP[p])
        for (long long m = p * p; m <= N; m += p) isP[m] = 0;
vector<int> gapAt(N + 1, 0), fromAt(N + 1, 0);
int last = 0, best = 0, bestFrom = 0;
for (int x = 2; x <= N; x++) {
    if (isP[x]) {
        if (last > 0 && x - last > best) { best = x - last; bestFrom = last; }
        last = x;
    }
    gapAt[x] = best;
    fromAt[x] = bestFrom;
}
```

`p * p` `long long` me compute hota hai. `N = 10^6` ke liye ye waise bhi `int` ko overflow nahi kar sakta, par jab yahi code `2^31` ke kareeb `N` ke saath dobara use ho, tab aadat kaam aati hai. `vector<char>` har number ke liye 1 byte leta hai, to sieve lagbhag 1 MB hai.

**Java: wahi `boolean[]` aur `int[]` ke saath.**

```java
boolean[] composite = new boolean[N + 1];
composite[0] = composite[1] = true;
for (long p = 2; p * p <= N; p++)
    if (!composite[(int) p])
        for (long m = p * p; m <= N; m += p) composite[(int) m] = true;
int[] gapAt = new int[N + 1], fromAt = new int[N + 1];
int last = 0, best = 0, bestFrom = 0;
for (int x = 2; x <= N; x++) {
    if (!composite[x]) {
        if (last > 0 && x - last > best) { best = x - last; bestFrom = last; }
        last = x;
    }
    gapAt[x] = best;
    fromAt[x] = bestFrom;
}
```

Naya `boolean[]` poora `false` hota hai, to "composite" store karna aur kuch saaf na karna natural hai; sirf 0 aur 1 haath se set hote hain. `10^6 + 1` entries ke 3 arrays lagbhag 9 MB lete hain, 256 MB ke kaafi andar.

## Code likho

Agar walk saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya sieve 0 aur 1 ko saaf karta hai, aur kaatna `p · p` se shuru karta hai?
- Kya sieve sabse bade `n` ke size ka hai, `N + 1` boxes ke saath?
- Kya record sirf strictly bade gap par badalta hai?
- Kya `gap_at[x]` har `x` par store hota hai, sirf primes par nahi?
- Kya jawab `n` par padha jaata hai, `n - 1` par nahi?
- Kya stored gap 0, `-1` print karta hai?
- Kya output 1 buffer me banta hai, kyunki 5 · 10^4 lines ho sakti hain?

[[code-tabs]]

Saare 5 programs pehle har sawaal padhte hain, sabse bade `n` tak ek baar sieve karte hain, walk ek baar chalaate hain, aur phir har sawaal ka jawab 1 lookup se dete hain. C++, C aur JavaScript har sieve box ke liye 1 byte use karte hain; Java `boolean[]` use karta hai; Python `bytearray` use karta hai aur har prime ke multiples ko 1 slice assignment se kaatta hai, jo sieve ko tez rakhta hai. Java output ko `StringBuilder` me jama karta hai, aur C++ ek `string` me, to 5 · 10^4 lines ek saath likhi jaati hain.

## Jaancho aur seekho

Example 1 par code chalaate hain aur 4 records aate dekhte hain, phir 4 lookups.

[[visual:dhaba-gap-dry-run]]

30 tak ki walk `(2, 3)`, `(3, 5)`, `(7, 11)` aur `(23, 29)` par naye records set karti hai. `(5, 7)`, `(13, 17)` aur `(19, 23)` ke ties kuch nahi badalte. Phir har sawaal 1 stored record padhta hai.

**Time complexity:** O(N log log N + q). Sieve lagbhag `N · log log N` kadam hai, walk `N` kadam, aur har sawaal O(1). `N = 10^6` aur `q = 5 · 10^4` ke liye ye kuch million kadam hai, brute force ke lagbhag `1.5 · 10^11` ke mukaable.

**Space complexity:** sieve aur 2 prefix arrays ke liye O(N).

Dilchasp observations:

- **Prefix maximum "ab tak ka best" wale sawaalon ka jawab O(1) me deta hai.** Ye prefix sum ka max version hai.
- **Record kam hi badalta hai.** 10^6 tak ye sirf 18 baar badalta hai: 1, 2, 4, 6, 8, 14, 18, 20, 22, 34, 36, 44, 52, 72, 86, 96, 112 aur 114. To tum sirf ye 18 records bhi store kar sakte ho aur `r ≤ n` wala aakhri record binary search se dhoondh sakte ho.
- **Prime gaps dheere badhte hain.** 10^6 tak average gap lagbhag `10^6 / 78498` hai, 13 ke kareeb, aur sabse bada 114 hai.
- **"`n` tak" sirf primes par kaatta hai.** Jawab sirf prime `n` par badalta hai, to tests ko wahin dekhna chahiye.
- **`p · p` se kaatna** kaam bachaata hai aur sieve ko lagbhag `N · log log N` par rakhta hai.

Humne kaise test kiya:

- Brute force ne, har sawaal par naya sieve, har chhota test aur samples check kiye.
- Record prime par aur usse 1 neeche `n` wale tests jawab `n - 1` par padhna pakadte hain.
- Naye record se theek pehle ke tests, jahan kai jodiyan record gap ke saath tie karti hain, `>=` pakadte hain.
- 1 se 6 tak ke `n` wale kai sawaal 1 ko prime maanna pakadte hain.
- Har expected line gap ko hi compare karti hai, to `r - p - 1` turant fail hota hai.
- `n = 10^6` ke 5 · 10^4 sawaalon wale tests speed aur sabse bada output check karte hain.

Aam galtiyan:

- 1 ko prime marked chhod dena.
- `>=` use karna aur tie ki aakhri jodi print karna.
- `n` se neeche ke primes se jawab dena.
- Gap ko `r - p - 1` naapna.
- Har sawaal ke liye phir se sieve karna.
- Java me slow output method se line by line print karna.

Is chapter ke related problems: `prime-count-queries` (wahi sieve, phir primes ka prefix **count**), `segmented-prime-count` (10^6 se kaafi aage ki window me primes, segmented sieve ke saath), aur `largest-common-step` (ek gcd samasya jo list par 1 running value fold karti hai).

Interview follow-ups:

- **Agar har sawaal range `[l, r]` de aur sabse bada gap maange jiske dono primes uske andar hon to?** Prefix maximum ab kaam nahi karta. Gaps ko array me rakho aur range maximum ke liye sparse table use karo, tie par pehla index.
- **Agar `n` `10^7` tak jaaye to?** Wahi plan chalta hai, par memory maayne rakhti hai: har sieve box ke liye 1 byte ya 1 bit use karo, aur `10^7` ints ke 2 arrays ki jagah sirf records store karo (`10^7` tak unme se 22).
- **Agar sawaal sabse chhota gap ho to?** `(2, 3)` ke baad har gap kam se kam 2 hai, aur `(3, 5)` us tak pahunchta hai, to km 5 ke baad jawab fixed hai. Kabhi kabhi twist samasya ko aasaan bana deta hai.
- **Agar dhabe aise numbers par hote jinke theek 2 prime factors hon to?** Sieve ko prime factors ginne wala bana do, jaise `exactly-k-prime-factors` me, aur wahi walk rakho.
- **Har `n` ke liye array store kiye bina sawaalon ka jawab kaise doge?** Sawaalon ko sort karo, ek baar chalo, aur har sawaal ka jawab tab do jab walk uske `n` tak pahunche: offline version.

**Revision card:** sabse bade `n` tak 1 sieve; `last`, `best`, `best_from` ke saath `x = 2..N` par walk; record sirf `>` par; har `x` par store; jawab = `n` par value; 0 → `-1`.

**Jab har sawaal ek hi list ko alag jagah se kaate, to har kaat ke liye running jawab ek baar bana lo, aur har sawaal 1 lookup ban jaata hai.**
