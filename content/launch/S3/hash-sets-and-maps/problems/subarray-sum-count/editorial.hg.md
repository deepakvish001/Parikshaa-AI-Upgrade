## Samasya

**Ek dukaan ke paas `n` dinon me se har din ka nateeja hai: munaafa (positive), nuksaan (negative) ya 0. 1 ya zyada lagataar dinon ke wo hisse gino jinke nateeje jud kar theek `k` banate hain.**

```
Input:
6 5
2 3 -1 1 5 -5

Output:
5
```

5 hisse jud kar 5 banate hain: din 1 se 2 (2 + 3), din 1 se 4 (2 + 3 − 1 + 1), din 3 se 5 (−1 + 1 + 5), akela din 5, aur din 1 se 6, jahan saare 6 din milkar 5 dete hain. Dhyaan do ki 5 me se 3 din 1 par shuru hote hain, aur unme se 2 me ek nuksaan hai. Dono baatein kaam aayengi.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki kya gina ja raha hai.

Statement ko tod kar dekho:

- **Hissa lagataar din hai**, kisi din `l` se kisi din `r` tak, `l ≤ r` ke saath. 1 din ka hissa bhi chalta hai.
- **Uska total `a_l + ... + a_r` hai.** Hume total theek `k` chahiye.
- **Hum hisse ginte hain, totals nahi.** Same total wale par alag start ya end wale 2 hisse 2 alag hisse hain.
- **Din negative ho sakte hain.** Nuksaan total ko neeche le jaata hai. To lamba hissa hamesha bada total nahi rakhta.
- **`k` bhi negative ya 0 ho sakta hai.**

To jawab un pairs `(l, r)` ki ginti hai jinme `l ≤ r` aur total `k` ke barabar hai.

Hal pata nahi, par dhaancha pata hai:

```
read n, k and the days -> walk the days once with a running total -> count, using a map, how many earlier totals fit -> print the count
```

> **Note:** "Lagataar" chaabi wala shabd hai. Agar hum koi bhi din chun sakte, sirf ek block nahi, to ye bahut mushkil samasya hoti. Kyunki din ek block banate hain, din `l` se `r` ka total 2 running totals ke antar ke roop me likha ja sakta hai. Yahi idea ye editorial banata hai.

### Input ke sawaal

- Kitne din? **1 se 10^5 tak.** `n(n + 1) / 2` hisse hain, lagbhag 5 · 10^9. Hum har ek ko nahi dekh sakte. Hume O(n) ke kareeb kuch chahiye.
- Ek din kitna bada? **−10^9 se 10^9 tak.** Har din 32-bit `int` me aata hai, par kai dinon ka total nahi. Saare dinon ka total 10^5 · 10^9 = 10^14 tak ja sakta hai. Uske liye 64 bits chahiye: C++ me `long long`, Java me `long`.
- `k` kitna bada? **−10^14 se 10^14 tak**, to wo bhi 64-bit hai.
- Jawab kitna bada ho sakta hai? Agar har din 0 ho aur `k = 0`, to har hissa ginti me aata hai: `n(n + 1) / 2`, jo `n = 10^5` ke liye 5000050000 hai. Ye 2^31 − 1 = 2147483647 se bada hai. **Jawab ko bhi 64 bits chahiye.**

### Output ke sawaal

- Kya print karna hai? **1 integer**, ginti.
- Kya ye 0 ho sakta hai? **Haan**, jab koi hissa jud kar `k` na bane.
- Kya ye unique hai? **Haan**, ye ek ginti hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle chhote cases haath se dekhte hain.

**Example 1:** din `2 3 -1 1 5 -5`, `k = 5` → `5`.

**Kyun ye example?** Isme beech me ek nuksaan (−1) aur end me ek nuksaan (−5) hai. Hissa "din 1 se 6" sirf isliye chalta hai kyunki aakhri din total ko 10 se waapas 5 par le aata hai. Jo tareeka maan le ki totals sirf badhte hain, wo ise chhod dega. Saath hi, 5 me se 3 hisse din 1 par shuru hote hain, jo test karega ki hamara tareeka us hisse ko kaise sambhalta hai jiske pehle kuch nahi.

**Example 2:** din `0 0 0 0`, `k = 0` → `10`.

**Kyun ye example?** Har hissa ginti me aata hai. Ye dikhata hai ki jawab `n` se bahut bada ho sakta hai, aur kai hisse same start ya same end share kar sakte hain. `n = 10^5` ke liye yahi input 5000050000 deta hai, jo `int` me nahi aata.

**Example 3:** din `1000000000 1000000000 1000000000`, `k = 3000000000` → `1`.

**Kyun ye example?** Har din `int` me aata hai, par saare 3 ka total nahi. `int` me rakha running total 2147483647 se aage chala jaata, wrap ho kar negative number ban jaata, aur program 0 print karta.

### Brute force

Seedha tareeka: har start `l` ke liye `r` ko `l` se end tak chalao aur ek running total rakho. Jab bhi total `k` ke barabar ho, 1 gino.

```
count = 0
for l in 1 .. n:
    total = 0
    for r in l .. n:
        total += a[r]
        if total == k: count += 1
print count
```

Ye sahi kyun hai? Ye `l ≤ r` wale har pair `(l, r)` par theek ek baar jaata hai. Har pair ke liye `total` theek `a_l + ... + a_r` hai, kyunki ye har `l` ke liye 0 se shuru hota hai aur dinon ko 1 by 1 jodta hai. To ye theek wahi hisse ginta hai jo hume chahiye.

Ye kitna fast hai? Inner loop `n + (n − 1) + ... + 1 = n(n + 1) / 2` baar chalta hai. `n = 10^5` ke liye ye lagbhag 5 · 10^9 jod hain. C++ me bhi isme kai seconds lagte hain. Ye tareeka hum chhote tests check karne ke liye rakhte hain.

### Optimal

**Step 1: prefix sums.** Ye idea poore solution ki neev hai, to chalo ise dheere dheere banaate hain.

`P[0] = 0` define karo, aur har din `r` ke liye `P[r]` = din 1 se `r` tak ka total. Ise har din 1 jod se bhar sakte hain:

```
P[0] = 0
P[r] = P[r - 1] + a[r]     for r = 1 .. n
```

`P[r]` ko **prefix sum** kehte hain: pehle `r` dinon ka jod. `P[0]` ek bhi din ka jod nahi, jo 0 hai. Ye raha Example 1:

```
day r :   0   1   2   3   4   5   6
a[r]  :       2   3  -1   1   5  -5
P[r]  :   0   2   5   4   5  10   5
```

Ab zaroori baat. Din `l` se `r` ka total din 1 se `r` ka total hai, minus din 1 se `l − 1` ka total:

```
a[l] + a[l+1] + ... + a[r]  =  P[r] - P[l - 1]
```

Kyun? `P[r]` hai `a[1] + ... + a[l−1] + a[l] + ... + a[r]`. `P[l − 1]` hai `a[1] + ... + a[l−1]`. Ghatao, aur pehla hissa kat jaata hai. Jo bachta hai wo theek hissa hai. Ise Example 1 par check karo: din 3 se 5 ko −1 + 1 + 5 = 5 dena chahiye. Aur `P[5] − P[2] = 10 − 5 = 5`. Sahi.

Yahin `P[0]` apni jagah kamaata hai. Din 1 par shuru hone wale hisse ke liye `l − 1 = 0`, aur formula ko `P[0]` chahiye. Din 1 se 2 `P[2] − P[0] = 5 − 0 = 5` dete hain. `P[0]` ke bina hum din 1 par shuru hone wale hisse likh hi nahi paate.

**Step 2: hisson ko pairs me badlo.** Hissa `l..r` jud kar `k` tab banta hai jab:

```
P[r] - P[l - 1] = k      which is the same as      P[l - 1] = P[r] - k
```

`j = l − 1` likho. Tab `j` 0 se `r − 1` tak jaata hai. To:

> din `r` par **khatam** hone wale hisson ki ginti = un indices `j` ki ginti jinme `0 ≤ j < r` aur `P[j] = P[r] − k`.

Humne "hisse gino" ko "har `r` ke liye, ek di gayi value ke barabar pehle ke prefix sums gino" me badal diya. Ye values ke baare me ek ginti ka sawaal hai, aur values ginna hi to hash map ka kaam hai.

**Step 3: chalte chalte bharta count map.** `r` ko 1 se `n` tak chalao. Ek map `seen` rakho jo prefix sum se ye bataye ki wo `P[0], P[1], ..., P[r − 1]` me kitni baar aaya. Din `r` par:

1. Pichhle se `P[r]` nikalo.
2. **Dekho:** `seen[P[r] − k]` ko jawab me jodo (agar nahi hai to 0). Ye `r` par khatam hone wale saare hisse hain.
3. **Jodo:** `seen[P[r]]` ko 1 badhao, taaki baad ke din use use kar sakein.

Aur pehle din se pehle `seen` me `P[0] = 0` ek baar pehle se hona chahiye. Wahi line `seen[0] = 1` hai. Hum poora array `P` kabhi store nahi karte, sirf current value `pre`:

```
seen = {0: 1}        # P[0] = 0 has appeared once
pre = 0, ans = 0
for each day x:
    pre += x                        # now pre = P[r]
    ans += seen.get(pre - k, 0)     # stretches that end today
    seen[pre] = seen.get(pre, 0) + 1
print ans
```

Chalo ise Example 1 par chalate hain, `k = 5`:

- Shuru: `seen = {0: 1}`.
- Din 1, `x = 2`: `pre = 2`. `2 − 5 = −3` dhoondho: nahi hai. `ans = 0`. 2 jodo: `seen = {0: 1, 2: 1}`.
- Din 2, `x = 3`: `pre = 5`. `0` dhoondho: ek baar hai. `ans = 1` (din 1 se 2). 5 jodo.
- Din 3, `x = −1`: `pre = 4`. `−1` dhoondho: nahi hai. 4 jodo.
- Din 4, `x = 1`: `pre = 5`. `0` dhoondho: ek baar. `ans = 2` (din 1 se 4). 5 jodo: ab `seen[5] = 2`.
- Din 5, `x = 5`: `pre = 10`. `5` dhoondho: do baar. `ans = 4` (din 3 se 5 aur akela din 5). 10 jodo.
- Din 6, `x = −5`: `pre = 5`. `0` dhoondho: ek baar. `ans = 5` (din 1 se 6). 5 jodo.

Hum 5 print karte hain. Sahi. Din 5 par map ne 1 lookup me jawab diya "pehle ke 2 prefix sums 5 ke barabar hain". Wo `P[2]` aur `P[4]` hain, aur wo hisse 3..5 aur 5..5 dete hain.

Ab Example 2, `0 0 0 0` aur `k = 0`, jahan map ki counts sach me badhti hain. Har prefix sum 0 hai, aur hum har din `0 − 0 = 0` dhoondhte hain:

- Din 1: `pre = 0`. Map me 0 ek baar hai (khaali prefix). `ans = 1`. Phir `seen[0] = 2`.
- Din 2: `pre = 0`. Map me 0 do baar hai. `ans = 1 + 2 = 3`. Phir `seen[0] = 3`.
- Din 3: `ans = 3 + 3 = 6`. Phir `seen[0] = 4`.
- Din 4: `ans = 6 + 4 = 10`. Phir `seen[0] = 5`.

Din `r` par lookup `r` lautata hai: hissa din 1 se `r` me se kisi par bhi shuru ho sakta hai. Jawab `1 + 2 + 3 + 4 = 10` hai. Isi wajah se map ko **counts** rakhne chahiye, sirf "dekha ya nahi dekha" nahi. Ek set kehta "haan, 0 dekha gaya" aur har din 1 jodta, kul 4.

Shaayad tum ye ginti ka idea pehle plain values ke saath dekh chuke ho: `a_i + a_j = t` wale pairs `i < j` ginne ke liye `j` ko chalao aur `t − a_j` ke barabar pehle ki values ki ginti jodo. Yahan "values" prefix sums hain aur pair ka rule ek antar hai, `P[r] − P[j] = k`, par chalna wahi hai: pehle walon me partner dhoondho, phir khud ko jodo.

**Ye sahi kyun hai?** Hum ek invariant saabit karte hain: jab hum din `r` par pahunchte hain, dekhne se pehle, har value `v` ke liye `seen[v]` un indices `j` ki ginti hai jo `0..r−1` me hain aur jinme `P[j] = v`.

- Din 1 se pehle sirf index `j = 0` hai, `P[0] = 0` ke saath. Map `{0: 1}` hai. Sach.
- Din `r` par dekhna `seen[P[r] − k]` padhta hai, jo invariant ke hisaab se `P[j] = P[r] − k` wale `j < r` ki ginti hai. Ye theek `r` par khatam hone wale hisson ki ginti hai. Phir jodna `P[r]` daalta hai, to invariant din `r + 1` ke liye bhi sach rehta hai.

Har hissa theek 1 din `r` par khatam hota hai, isliye saare `r` par jodne se har hissa theek ek baar gina jaata hai.

> **Note:** "Pehle dekho, phir jodo" ka order maayne rakhta hai. Agar hum pehle `P[r]` jodein aur phir dekhein, to `k = 0` ke saath lookup khud `P[r]` ko dhoondh leta hai aur `r + 1` se `r` tak ka "hissa" ginta hai, jo khaali hai. Example 2 par wo order 10 ki jagah 14 print karta hai. Pehle dekhne ka matlab hai ki sirf `j < r` wale indices gine jaate hain.

**Ye kitna fast hai?** 1 pass, har din 1 lookup aur 1 update ke saath. Hash map ke liye har ek average O(1) hai, to poora kaam average O(n) hai: `n = 10^5` ke liye lagbhag 2 · 10^5 map operations, brute force ke 5 · 10^9 jod ke muqaable. Map me zyada se zyada `n + 1` keys hoti hain, to space O(n) hai.

"Average" kyun? Hash map keys ko unke hash se buckets me daalta hai. Jaan-boojh kar banaye inputs jo bahut saari keys 1 bucket me daalein, use dheema kar sakte hain. Ek baad ka chapter aise anti-hash inputs aur custom hash functions dikhata hai. Hamare tests aam data hain.

**Types.** `pre` size me 10^14 tak ho sakta hai, to wo `long long` ya `long` hai. `pre − k` size me lagbhag 2 · 10^14 tak hai, phir bhi 64 bits ke kaafi andar. Jawab 5000050000 ho sakta hai, to wo bhi `long long` ya `long` hai. Map me rakhi ginti zyada se zyada `n + 1` hai, to wo `int` me aati hai, par unhe jodne wala jawab nahi.

**C++: `unordered_map<long long, long long>` aur `find`.**

```cpp
unordered_map<long long, long long> seen;
seen.reserve(2 * n + 2);
seen[0] = 1;
long long pre = 0, ans = 0;
// for each day x:
pre += x;
auto it = seen.find(pre - k);
if (it != seen.end()) ans += it->second;
seen[pre]++;
```

Hum `find` se padhte hain. `ans += seen[pre - k];` likhne se bhi sahi number milta, kyunki missing key 0 padhi jaati hai. Par wo us missing key ko value 0 ke saath **insert** kar deta hai. `n` dinon me ye `n` tak bekaar keys jod sakta hai aur map ka size dugna kar sakta hai. `seen[pre]++` theek hai, kyunki hum chahte hain ki wo key ho. `reserve` pehle se jagah bana deta hai taaki map baar baar rehash na kare.

**Java: `HashMap<Long, Integer>`, `getOrDefault` aur `merge`.**

```java
HashMap<Long, Integer> seen = new HashMap<>(4 * n + 4);
seen.put(0L, 1);
long pre = 0, ans = 0;
// for each day x:
pre += x;
ans += seen.getOrDefault(pre - k, 0);
seen.merge(pre, 1, Integer::sum);
```

`getOrDefault(pre − k, 0)` bina insert kiye padhta hai aur kabhi `null` nahi deta. `merge(pre, 1, Integer::sum)` ka matlab hai "agar `pre` naya hai to 1 rakho, warna uski ginti me 1 jodo". Java me counter likhne ka ye chhota tareeka hai.

Keys `Long` objects hain aur counts `Integer` objects. Ye **boxing** hai: har `long` ek object me lapeta jaata hai, aur `pre − k` ke saath har lookup ek naya `Long` banata hai. Isme memory aur time lagta hai, lagbhag 50 se 80 bytes har entry. 10^5 entries ke liye ye sirf kuch megabytes aur ek second se kaafi kam hai, to in sizes par `HashMap<Long, Integer>` theek hai. 10^7 entries ke liye tum primitive `long` keys wali haath se likhi table chahoge. `0L` par dhyaan do. `HashMap<Long, Integer>` ke liye `seen.put(0, 1)` compile hi nahi hota. Par `seen.getOrDefault(0, 0)` jaisa lookup compile ho jaata hai, kyunki `get` aur `getOrDefault` koi bhi `Object` le lete hain. Java 0 ko `Integer` me box karta hai, jo kabhi `Long` key ke barabar nahi hota, to lookup chupchaap kuch nahi dhoondhta. Har key `long` rakho.

**Python: ek `dict`.** `seen.get(pre - k, 0)` surakshit read hai. Python integers kabhi overflow nahi hote, to wahan 64 bits ki chinta nahi.

**JavaScript: `Number` keys wala `Map`.** Yahan sabse badi values key ke liye lagbhag 2 · 10^14 aur jawab ke liye lagbhag 5 · 10^9 hain. Dono 2^53 ≈ 9 · 10^15 se bahut neeche hain, jahan JavaScript `Number` poore numbers ke liye exact rehna band karta hai. To plain numbers exact hain aur `BigInt` nahi chahiye.

**C: koi hash map nahi.** C reference saare `n + 1` prefix sums store karta hai, unhe (value, index) se sort karta hai, aur har `r` ke liye `r` se chhote index wali `P[r] − k` ke barabar entries 2 binary searches se ginta hai. Ye O(n log n) hai, phir bhi fast.

### Lalchaane wale galat mod

**Galat mod 1: `seen[0] = 1` bhool jaana.** Khaali map se shuru karna natural lagta hai, kyunki "abhi kuch dekha nahi gaya".

**Lekin ye galat jawab deta hai!** Din 1 par shuru hone wale har hisse ko `P[0] = 0` chahiye. Example 1 par khaali-map version din 1 se 2, din 1 se 4 aur din 1 se 6 chhod deta hai, aur 5 ki jagah 2 print karta hai. Example 2 par ye 10 ki jagah 6 print karta hai. Map me 0 koi trick nahi. Ye ek bhi din ka prefix sum nahi hai, aur formula ko iski zaroorat hai.

**Galat mod 2: sliding window.** "Total `k` wale hisse gino" jaisi problem ke liye kai log 2 pointers ki taraf jaate hain: window ko right par badhao, aur jab tak total `k` se bada hai, left se din hatao. Ye tab chalta hai jab har din munaafa ho. Tab badi window ka total hamesha bada hota hai, to ek baar total bahut bada ho gaya, to left wala din baad me khatam hone wale kisi achhe hisse ka hissa kabhi nahi ban sakta.

Nuksaan ke saath ye tark toot jaata hai. Example 1 par window din 1 se 5 tak badhti hai total 10 ke saath, jo bahut bada hai, to wo din 1 aur 2 hata deti hai. Par din 1 se 6 ka total 5 hai, kyunki din 6 5 ka nuksaan hai. Window din 1 pehle hi phenk chuki hai aur wo hissa kabhi nahi dekhti. Wo akela din 5 bhi chhod deti hai. Wo 5 ki jagah 3 print karti hai. Example 2, `0 0 0 0` aur `k = 0`, par wo har end ke liye sirf 1 hissa ginti hai aur 10 ki jagah 4 print karti hai.

**Galat mod 3: running total `int` me.** Har din `int` me aata hai, to `int pre` surakshit lagta hai. Hai nahi. Example 3 par totals 1000000000, phir 2000000000, phir 3000000000 hain, jo 2147483647 se aage hai. Practice me value wrap ho kar −1294967296 ban jaati hai. C++ me signed overflow undefined behaviour hai, aur Java me ye chupchaap wrap hota hai. Dono tarah `pre − k` ka lookup galat value maangta hai, aur program 1 ki jagah 0 print karta hai. Hamare tests me bade munaafe ki lambi lines hain, to total 2^31 ko kai baar paar karta hai.

**Galat mod 4: poore input par brute force.** Ye sahi hai, par 5 · 10^9 steps 1 second me nahi aate. 10^5 dinon wale tests ise TLE se pakadte hain.

> **Note:** "Hisse ka sum" wali problem par 2 pointers lene se pehle signs check karo. Agar har value positive hai, to window theek hai. Agar values negative ya 0 ho sakti hain, to map ke saath prefix sums use karo.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya map total 0 ko ek baar gin kar shuru hota hai?
- Kya order "`pre − k` dhoondho, phir `pre` jodo" hai?
- Kya `pre`, `k` aur jawab 64-bit (`long long`, `long`) hain?
- C++ me, kya map `find` se padha jaata hai, taaki missing keys insert na hon?
- Java me, kya 0 key ek `Long` (`0L`) hai, aur kya map `getOrDefault` se padha jaata hai?
- Kya negative numbers sahi padhe jaate hain? Fast readers ko minus sign sambhalna chahiye.

[[code-tabs]]

C++ aur Java code line by line milte hain: `n` aur `k` padho, map ko 0 se shuru karo, phir 1 loop jo din jodta hai, dekhta hai, aur total jodta hai. Dono minus sign sambhalne wale fast readers use karte hain. Python aur JavaScript wahi loop hain ek `dict` aur ek `Map` ke saath. C prefix sums ko hash karne ki jagah sort karta hai.

> **Note:** Count map ko kabhi apni keys kisi order me nahi chahiye, isliye farak nahi padta ki `unordered_map` aur `HashMap` ka koi defined iteration order nahi. Sorted `map` ya `TreeMap` bhi chalega, par wo har step O(log n) leta hai, average O(1) ki jagah.

## Jaancho aur seekho

Chalo code ko din `1 2 -2 3` aur `k = 3` par chalate hain. Map ko badhte dekho, aur dekho ki din 4 ka lookup ek saath 2 hisse kaise dhoondhta hai.

[[visual:prefix-count-dry-run]]

Running totals 1, 3, 1 aur 4 hain. Din 2 par total 3 hai, aur `3 − 3 = 0` map me ek baar hai: hissa din 1 se 2. Din 3 par total phir 1 hai, to map me ab total 1 do baar hai. Din 4 par total 4 hai, aur `4 − 3 = 1` map me do baar hai: hisse din 2 se 4 (2 − 2 + 3) aur akela din 4. Jawab 3 hai.

**Time complexity:** average O(n). Dinon par 1 pass, har din 1 map lookup aur 1 map update, har ek average O(1). `n = 10^5` ke liye ye lagbhag 2 · 10^5 map operations hain. Brute force ko lagbhag 5 · 10^9 jod chahiye.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n + 1` alag totals rakhta hai.

Dilchasp baatein:

- **Hissa 2 prefixes ka antar hai.** Ek baar `sum(l..r) = P[r] − P[l − 1]` dikh jaaye, to hisson ka sawaal numbers ke pairs ka sawaal ban jaata hai.
- **Diye gaye antar wale pairs map ki problem hain.** `P[j] = P[r] − k` wale `j < r` ginna wahi hai jo current value ke saath jodne wali pehle ki values ginna, jo tum diye gaye sum wale pairs ke liye pehle kar chuke ho.
- **Khaali prefix asli hai.** `P[0] = 0` koi special case nahi jise baad me chipkaya jaaye. Ye 0 dinon ka total hai, aur formula ko iski zaroorat hai.
- **Signs tareeka tay karte hain.** Sirf positive dinon ke saath window chalti hai. Nuksaan ke saath sirf prefix sums.

Humne ise kaise test kiya:

- Brute force, jo har hissa seedha jodta hai, ne har chhota test check kiya.
- −3 se 3 tak ke dinon wale chhote tests me kai barabar prefix sums hain, to map ki counts aksar 1 se badi hoti hain.
- `k = 0` wale sab-zero tests sabse bada jawab dete hain, `n = 10^5` ke liye 5000050000, jo 32-bit jawab aur window tareeke ko pakadta hai.
- "Wrap" tests me munaafe ki lambi lines hain taaki running total 2^31 paar kare, aur `k` us point ke aar-paar ek lambe hisse ka total hai. Wo `int` running total ko pakadte hain.
- 10^9 ke paas dinon wale tests `int` total ko turant pakadte hain.
- "Wave" tests munaafa aur nuksaan baari baari rakhte hain, to window tareeka zyaadatar hisse chhod deta hai.
- Har test jisme koi hissa din 1 par shuru ho, us map ko pakadta hai jo 0 se shuru nahi hota.
- 10^5 dinon wale tests O(n^2) tareeke ko TLE se pakadte hain.

Aam galtiyan:

- Map ko `{0: 1}` ki jagah khaali shuru karna.
- Current total ko dhoondhne se pehle jod dena.
- Running total ya jawab ko `int` me rakhna.
- Jab din negative ho sakte hain tab sliding window use karna.
- C++ me `seen[pre - k]` se padhna aur map ko bekaar zeros se bharna.
- Java me `Long` keys wale map me `int` dhoondhna.
- Aisa fast reader jo minus sign gira de.

Is chapter ke related problems: `pair-sum-count` (diye gaye sum wale values ke pairs gino, plain values par wahi map ginti ka idea) aur `longest-distinct-streak` (ek window jo chalti hai, kyunki uska rule sirf aage badhta hai).

Interview follow-ups:

- **Agar total `k` wala sabse lamba hissa chahiye to?** Map me count ki jagah wo **pehla** index rakho jahan har prefix sum aaya. Din `r` par agar `P[r] − k` map me index `j` par hai, to hissa `j + 1..r` ek candidate hai. Ek baar rakha index kabhi overwrite mat karo.
- **Agar wo hisse chahiye jinka total `m` se divisible ho to?** Key ke roop me `P[r] mod m` use karo, aur same remainder wale pehle ke prefixes gino. C++ aur Java me negative remainders se savdhaan: `((P % m) + m) % m` use karo.
- **Agar har din positive ho to?** Tab sliding window sahi hai aur use map bilkul nahi chahiye, sirf O(1) extra space.
- **Agar din ek grid me hon aur total `k` wale rectangles chahiye to?** Rows ka ek pair fix karo, unke beech ke columns ko column totals ke 1 array me daba do, aur us array par yahi tareeka chalao.
- **Agar koi tumhare hash map ko dheema karne ke liye input banaye to?** Ye ek baad ke chapter ka anti-hash topic hai: random seed wala custom hash ise theek karta hai.

**Revision card:** prefix sums aur ek count map; `seen = {0: 1}`; har din, `pre += x`, phir `ans += seen.get(pre − k, 0)`, phir `seen[pre] += 1`; jodne se pehle dekho; `pre` aur `ans` 64 bits me; negatives ke saath window fail hoti hai; average O(n).

**Har hisse ko 2 prefix sums ke antar me badlo, ek count map ko pehle walon ko yaad rakhne do, aur wo 0 kabhi mat bhoolo jisse tum shuru karte ho.**
