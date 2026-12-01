## Samasya

**Ek ledger me `n` entries hain, positive ya negative. 4 alag entries `i < j` aur `k < l` dhoondho jinme `a_i + a_j = a_k + a_l`, taaki 2 pairs koi entry share na karein, aur unke saath `YES` print karo. Agar aisi entries nahi hain, to `NO` print karo.**

```
Input:
5
1 5 5 9 2

Output:
YES
2 3 1 4
```

Entries 2 aur 3 5 aur 5 hain, jinka total 10 hai. Entries 1 aur 4 1 aur 9 hain, jinka total bhi 10 hai. 4 indices 2, 3, 1 aur 4 sab alag hain, to ye ek sahi jawab hai. Us jaal par dhyaan do jo pehle aata hai: entries 1, 2 (1 + 5) aur entries 1, 3 (1 + 5) dono ka total 6 hai, par wo entry 1 share karte hain, isliye wo nahi gine jaate.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki poochha kya gaya hai.

Statement ko tod kar dekho:

- **2 pairs.** Pair matlab 2 entries `i < j`. Hume 2 pairs chahiye, `(i, j)` aur `(k, l)`.
- **Barabar totals.** `a_i + a_j` ko `a_k + a_l` ke barabar hona chahiye.
- **Koi shared entry nahi.** Saare 4 indices alag hone chahiye. `(1, 2)` aur `(1, 3)` jaise 2 pairs allowed nahi, chahe unke totals match karein.
- **Koi bhi jawab.** Agar kai jawab hain, to hum unme se koi bhi print kar sakte hain. Ek checker program hamare 4 indices padhta hai aur unhe test karta hai.
- **Ya `NO`.** Agar aise 2 pairs nahi hain, to hum `NO` print karte hain.

Hal pata nahi, par dhaancha pata hai:

```
read n entries -> walk through all pairs, remembering each total -> stop at the first total that matches a pair with no shared entry -> print YES and the 4 indices, or NO
```

> **Note:** Jab koi problem "koi bhi sahi jawab" maanti hai, to ek checker tumhara output judge karta hai, use 1 fixed jawab se compare karne ki jagah. Isse tumhe azaadi milti hai, par tumhare jawab ko phir bhi har rule theek se maanna hoga: yahan `i < j`, `k < l`, 1 se `n` tak ke 4 alag indices, aur barabar totals.

### Input ke sawaal

- Kitni entries? **1 se 1000 tak.** Pairs ki ginti `n(n − 1) / 2` hai, jo `n = 1000` ke liye 499500 hai. Har pair ko ek baar dekhna theek hai. Har **pair ke pair** ko dekhna lagbhag 1.25 · 10^11 checks hai, jo bahut dheema hai.
- Ek entry kitni badi? **−2 · 10^9 se 2 · 10^9 tak.** Har entry 32-bit `int` me aati hai, jiski limit 2147483647 hai. Par 2 entries ka total 4 · 10^9 ya −4 · 10^9 ho sakta hai, jo fit nahi hota. **Totals ko 64 bits chahiye**: C++ me `long long`, Java me `long`.
- Kya entries repeat ho sakti hain? **Haan.** Repeats se hi "shared entry" wala jaal aata hai.
- Kya `n` 4 se chhota ho sakta hai? **Haan**, aur tab jawab hamesha `NO` hai, kyunki 4 alag entries hain hi nahi.

### Output ke sawaal

- Kya print karna hai? `YES` aur 4 indices, ya `NO`.
- Kya ye unique hai? **Nahi.** Koi bhi sahi jawab maana jaata hai. Par `YES` ya `NO` wala hissa unique hai: ya to jawab hai ya nahi.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle chhote cases haath se dekhte hain.

**Example 1:** `3 9 4 8 1 7` → `YES 1 2 3 4`.

**Kyun ye example?** Isme kai jawab hain: 3 + 9 = 4 + 8 = 12, 3 + 8 = 4 + 7 = 11, 9 + 1 = 3 + 7 = 10, aur bhi. Ye dikhata hai ki "koi bhi sahi jawab" sach me maayne rakhta hai. Hamara program dost ke program se alag jawab print kar sakta hai, aur dono sahi hain.

**Example 2:** `1 5 5 9 2` → `YES 2 3 1 4`.

**Kyun ye example?** Isme ek aisa match hai jo **nahi** ginta. Pairs `(1, 2)` aur `(1, 3)` dono ka total 6 hai, kyunki entries 2 aur 3 barabar hain. Wo entry 1 share karte hain. Jo program pehle barabar total par ruk jaaye, wo pairs ka ye galat jod print karta hai. Asli jawab 2 pairs baad aata hai.

**Example 3:** `1 2 4 8` → `NO`.

**Kyun ye example?** Saare 6 pair totals alag hain: 3, 5, 9, 6, 10 aur 12. `NO` kehne se pehle program ko har pair dekhna padta hai. Ye har tareeke ke liye sabse dheema case hai, aur hamare sabse bade tests aise hi bane hain.

### Brute force

Seedha tareeka: har pair `(i, j)` ko har baad ke pair `(k, l)` ke against try karo, aur 2 rules check karo.

```
pairs = all (i, j) with i < j
for each pair p = (i, j):
    for each later pair q = (k, l):
        if i, j, k, l are 4 different indices and a[i] + a[j] == a[k] + a[l]:
            print YES, i, j, k, l and stop
print NO
```

Ye sahi kyun hai? Har possible jawab pairs ka ek jod hai, aur loops har jod ko ek baar try karte hain. Check theek problem ka rule hai. To ye `YES` theek tab print karta hai jab jawab ho.

Ye kitna fast hai? Lagbhag `n^2 / 2` pairs hain, to lagbhag `(n^2 / 2)^2 / 2 = n^4 / 8` pairs ke jod. `n = 1000` ke liye ye lagbhag 1.25 · 10^11 hai. Jab jawab `NO` ho, sab check hote hain. Ye bahut dheema hai. Ise hum chhote tests check karne ke liye rakhte hain.

### Optimal

**Idea: har total yaad rakho.** Har pair ko har doosre pair se compare karne ki jagah, pairs par ek baar chalo. Har pair ke liye 1 sawaal poochho: "kya maine ye total pehle dekha hai?" Total se pair tak ka hash map iska jawab average O(1) me deta hai.

Hum pairs par ek fixed order me chalte hain: `j` 1 se `n` tak, aur har `j` ke liye `i` 1 se `j − 1` tak. Total `s` wale har pair `(i, j)` ke liye:

- Agar `s` map me nahi hai, to `first[s] = (i, j)` store karo.
- Agar `s` map me pair `(k, l)` ke saath hai, to check karo ki `(k, l)` aur `(i, j)` koi entry share karte hain ya nahi. Agar nahi, to `YES k l i j` print karo aur ruk jao. Agar share karte hain, to **kuch mat karo** aur aage badho.

```
first = empty map           # total -> the first pair that had it
for j in 1 .. n:
    for i in 1 .. j - 1:
        s = a[i] + a[j]
        if s not in first:
            first[s] = (i, j)
        else:
            (k, l) = first[s]
            if k, l, i, j are 4 different indices:
                print YES, k, l, i, j and stop
print NO
```

Ye order kyun, `j` bahar? Jab walk entry `j` par pahunchti hai, wo `j` se pehle ki entries ke beech ka har pair dekh chuki hoti hai. To row `j` ke baad walk pehli `j` entries se bani chhoti problem ko poori tarah hal kar chuki hoti hai. Isse walk ke baare me sochna aasaan hota hai, aur hum ise end me ek follow-up me phir use karenge.

Chalo ise Example 2, `1 5 5 9 2` par chalate hain:

- `j = 2`, `i = 1`: total 1 + 5 = 6. Naya. `first[6] = (1, 2)` store karo.
- `j = 3`, `i = 1`: total 1 + 5 = 6. `(1, 2)` ke saath stored. Shared entry 1. Aage badho.
- `j = 3`, `i = 2`: total 5 + 5 = 10. Naya. `first[10] = (2, 3)` store karo.
- `j = 4`, `i = 1`: total 1 + 9 = 10. `(2, 3)` ke saath stored. Indices 2, 3, 1 aur 4 sab alag hain. `YES 2 3 1 4` print karo.

Output sahi hai. Dhyaan do ki humne total 6 wala doosra pair kabhi store nahi kiya.

**Bada sawaal: kya har total ke liye 1 stored pair kaafi hai?** Jab naya pair stored pair se takraata hai, hum naya pair phenk dete hain. Kya isse koi jawab kho sakta hai? Shaayad baad ka koi pair us phenke hue pair se match kare, par stored wale se nahi?

Chalo saabit karte hain ki aisa kabhi nahi hota. 1 total `s` fix karo, aur maan lo ki total `s` wale kuch 2 pairs koi entry share nahi karte, yaani total `s` wala jawab hai. `e = (k, l)` ko hamari walk me total `s` wala pehla pair maano. Yahi wo hai jo hum store karte hain, aur ye kabhi replace nahi hota. 2 cases hain.

**Case 1: total `s` wala koi pair `f` `e` ke saath koi entry share nahi karta.** `f` walk me `e` ke baad aata hai, kyunki `e` total `s` wala pehla pair hai. Jab walk `f` par pahunchti hai, wo `s` dhoondhti hai, `e` paati hai, dekhti hai ki wo kuch share nahi karte, aur jawab ke saath ruk jaati hai. (Wo pehle bhi ruk sakti hai, kisi aur jawab par, jo bhi theek hai.)

**Case 2: total `s` wala har doosra pair `e` ko chhoota hai.** Hum dikhayenge ki ye case namumkin hai. Total `s` wala jawab hai, to total `s` wale 2 pairs `f` aur `g` hain jo koi entry share nahi karte. Unme se koi bhi khud `e` nahi hai: agar `f` `e` hota, to `g` `e` ke saath kuch share nahi karta, jo case 1 hai. To dono `e` ko chhoote hain, aur har ek `k` aur `l` me se theek 1 ko chhoota hai, kyunki jo pair `k` aur `l` dono rakhe wo khud `e` hai. Wo same wale ko nahi chhoo sakte, maan lo `k`, kyunki tab wo `k` share karte. To ek `k` ko chhoota hai aur doosra `l` ko. `f = (k, x)` aur `g = (l, y)` likho. Kyunki `f` aur `g` kuch share nahi karte, `x` aur `y` alag hain, aur koi bhi `k` ya `l` nahi.

Ab totals use karo:

```
a[k] + a[x] = s = a[k] + a[l]     so   a[x] = a[l]
a[l] + a[y] = s = a[k] + a[l]     so   a[y] = a[k]
```

Tab `a[x] + a[y] = a[l] + a[k] = s`. To pair `(x, y)` ka total bhi `s` hai. Aur `(x, y)` `e = (k, l)` ke saath koi entry share nahi karta. Ye hume case 1 me daal deta hai, jo case 2 ke ulat hai.

To jab bhi total `s` wala jawab ho, case 1 sach hai, aur walk jawab dhoondh leti hai. Ye har total `s` ke liye sach hai, isliye jab bhi koi jawab ho, walk `YES` print karti hai. Jab wo `YES` print karti hai, check ki wajah se jawab sahi hai. To tareeka sahi hai.

Ye raha proof kaam karte hue, entries `2 7 7 2` par. Walk total 9 ke saath `(1, 2)` store karti hai. Phir `(1, 3)` ka total bhi 9 hai, wo entry 1 share karta hai, aur phenk diya jaata hai. `(2, 3)` 14 store karta hai aur `(1, 4)` 4 store karta hai. Phir `(2, 4)` ka total 9 hai aur wo entry 2 share karta hai, to wo bhi phenk diya jaata hai. Humne `f = (1, 3)` phenka, jo `k = 1` ko chhoota hai, aur `g = (2, 4)`, jo `l = 2` ko chhoota hai, aur wo kuch share nahi karte. Kya humne jawab `f`, `g` kho diya? Nahi. Proof kehta hai `a[3] = a[2] = 7` aur `a[4] = a[1] = 2`, to pair `(3, 4)` ka total bhi 9 hai aur wo `(1, 2)` ke saath kuch share nahi karta. Walk ka theek agla pair `(3, 4)` hai, aur wo `YES 1 2 3 4` print karta hai.

> **Note:** Ye proof problem ka dil hai. Isi wajah se hum har total ke liye sirf 1 pair store kar sakte hain, aur har total ke liye pairs ki list rakhne ki jagah takkar ko ignore kar sakte hain. Yaad rakhne ka chhota rule: agar same total wale 2 pairs ek entry share karte hain, to baaki 2 entries barabar hain.

Chalo proof ko Example 2 par check karte hain. Total 6 ke liye stored pair `(1, 2)` hai, aur `(1, 3)` use chhoota hai. Kya total 6 wala jawab hai? Hume `a[y] = a[1] = 1` wala pair `(2, y)` chahiye hota, par koi aur entry 1 nahi hai. To total 6 wala koi jawab nahi, aur `(1, 3)` phenkne se kuch nahi khota. Total 10 ke liye jawab `(2, 3)` aur `(1, 4)` seedha mil jaata hai.

**Jaldi nikalna.** Hum pehle jawab par ruk jaate hain. Jab jawab `NO` ho, hume saare 499500 pairs dekhne padte hain, aur wahi worst case hai. Jab jawab ho, hum aksar bahut pehle ruk jaate hain. Hamare 1 random test me, jisme poori range me faili 1000 entries hain, walk `j = 453` par rukti hai, 499500 me se lagbhag 10^5 pairs ke baad. Ye "birthday paradox" ka kamaal hai: bahut saare random totals me 2 barabar wale totals khatam hone se bahut pehle aa jaate hain. Kai repeats wali entries ke liye pehla jawab bas kuch pairs ke baad aata hai.

**Ye kitna fast hai?** Zyada se zyada `n(n − 1) / 2` pairs, har ek me 1 lookup aur shaayad 1 store, har ek average O(1). To average O(n^2), `n = 1000` ke liye lagbhag 5 · 10^5 map operations, brute force ke 1.25 · 10^11 ke muqaable. Map me 499500 tak totals ho sakte hain, to space O(n^2) hai.

"Average" kyun? Hash map keys ko buckets me failata hai. Jaan-boojh kar banaye inputs jo bahut saari keys 1 bucket me daalein, use dheema kar sakte hain. Aise anti-hash inputs, aur unhe rokne wale custom hashes, ek baad ke chapter ka topic hain. Hamare tests aam data hain.

**64-bit totals.** Entries `int` me aati hain, par `2 · 10^9 + 2 · 10^9 = 4 · 10^9` nahi. To sum 64 bits me nikalta hai. C++ me hum entries ko `long long` me rakhte hain, to `a[i] + a[j]` 64-bit jod hai. Java me hum unhe `long` me rakhte hain. Agar entries `int` hoti, to hume `(long) a[i] + a[j]` likhna padta, taaki widening jod se **pehle** ho.

**C++: `unordered_map<long long, int>`, packed pairs.**

```cpp
unordered_map<long long, int> first;   // total -> k * n + l
first.reserve((size_t)n * (n - 1) / 2 + 1);
long long s = a[i] + a[j];
auto it = first.find(s);
if (it == first.end()) { first.emplace(s, i * n + j); continue; }
int k = it->second / n, l = it->second % n;
```

Hum `find` se padhte hain, `first[s]` se kabhi nahi, kyunki `first[s]` missing total ko pair `(0, 0)` ke saath insert kar deta, jo asli pair jaisa dikhta hai. Hum pair ko 1 `int` ke roop me store karte hain, `k * n + l`, aur `/` aur `%` se kholte hain. Ye `pair<int, int>` value se chhota aur fast hai. `k * n + l` 10^6 se kam hai, to aaram se fit hota hai. `reserve` saare totals ke liye ek saath jagah bana deta hai, to walk ke dauraan map kabhi rehash nahi karta.

**Java: `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> first = new HashMap<>(n * (n - 1) + 2);
long s = a[i] + a[j];
Integer got = first.get(s);
if (got == null) { first.put(s, i * n + j); continue; }
int k = got / n, l = got % n;
```

Yahan `get` aur `null` check natural tareeka hai: `null` matlab "total nahi dekha". Hum result ko `int` me nahi, `Integer` me rakhte hain, taaki `null` exception na phenke. Har total ek `Long` me box hota hai aur har packed pair ek `Integer` me. 499500 tak entries ke liye isme kuch das megabytes aur kuch sau milliseconds lagte hain, jo yahan theek hai. Shuruaati size `n * (n − 1) + 2` totals ki ginti ka lagbhag dugna hai, to map ko kabhi badhna nahi padta.

**Python: tuples ki `dict`.** Python integers overflow nahi hote, to sums exact hain. Reference pair ko tuple `(i, j)` ke roop me rakhta hai, jo zyada saaf padhta hai. 499500 entries ke liye ye lagbhag 90 MB use karta hai, limit ke andar.

**JavaScript: `Number` keys wala `Map`.** Totals size me zyada se zyada 4 · 10^9 hain, 2^53 se bahut neeche, to `Number` keys exact hain.

**C: hash ki jagah sort.** C reference saare pairs unke totals ke saath list karta hai, unhe total se sort karta hai, aur barabar totals ke har group ko dekhta hai. Upar ke proof se, group me jawab theek tab hai jab usme koi pair group ke pehle pair ke saath kuch share na kare. To har group par 1 pass kaafi hai. Ye O(n^2 log n) hai.

### Lalchaane wale galat mod

**Galat mod 1: pehle barabar total par ruk jaana.** Map ki wajah se jaise hi total repeat ho, print karne ka mann karta hai:

```cpp
auto it = first.find(s);
if (it != first.end()) { print YES with it->second and (i, j); stop; }
```

**Lekin ye galat jawab deta hai!** Example 2 par ye pair `(1, 3)` par ruk jaata hai, jiska total 6 stored `(1, 2)` se match karta hai, aur `YES 1 2 1 3` print karta hai. Entry 1 do baar use hui hai, to checker ise reject karta hai. Aur bura, `5 5 5` jaise input par ye `YES` print karta hai jabki sahi jawab `NO` hai: saare 3 pairs ka total 10 hai, par unme se koi bhi 2 ek entry share karte hain.

**Galat mod 2: `int` me jodna.** Har entry `int` me aati hai, to `int s = a[i] + a[j]` surakshit lagta hai. Hai nahi, aur yahan bug chalaak hai. Java me `int` jod wrap hota hai: asli total `t` `t − 2^32` ban jaata hai jab wo 2147483647 paar kare, ya `t + 2^32` jab wo −2147483648 se neeche jaaye. Jinke asli totals theek 2^32 = 4294967296 se alag hon, aise 2 totals tab **barabar** ho jaate hain. Hamare tests me aise pairs hain. Jaise, 1931681838 + 1940708047 = 3872389885, jo wrap ho kar −422577411 ban jaata hai. Aur −1986153290 + 1563575879 = theek −422577411. `int` program 2 barabar totals dekhta hai aur `YES` print karta hai, par asli totals 3872389885 aur −422577411 bahut door hain, aur sahi jawab `NO` hai. C++ me yahi code signed overflow hai, jo undefined behaviour hai.

**Galat mod 3: 4 nested loops.** Brute force sahi hai, par jab jawab `NO` ho to lagbhag 1.25 · 10^11 checks bahut dheema hai. Hamare sabse bade tests aise bane hain ki har pair total alag ho, jo poori search karwata hai.

**Galat mod 4: har total ke liye har pair store karna.** Har total ke liye saare pairs ki list rakhna aur naye pair ko sabse compare karna zyada surakshit lagta hai. Ye sahi hai, par dheema hai aur zyada memory leta hai, aur proof dikhata hai ki iski kabhi zaroorat nahi. Har total ke liye 1 pair kaafi hai.

> **Note:** Jab tum map design karo, to poochho ki value me kya hona chahiye. Yahan key ek total hai aur value bas 1 pair, pehla wala. Ye saabit karna ki 1 pair kaafi hai, solution ko simple aur fast dono bana gaya.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya totals 64 bits me nikalte hain (C++ me `long long` entries, Java me `long`)?
- Kya map bina insert kiye padha jaata hai (C++ me `find`, Java me `null` check ke saath `get`, Python me `get`)?
- Kya stored pair hamesha ke liye rehta hai, baad ke takraane wale pair se kabhi replace nahi hota?
- Kya check saare 4 indices compare karta hai: `k` ko `i` aur `j` se, aur `l` ko `i` aur `j` se?
- Kya indices 1 se print hote hain, `k < l` aur `i < j` ke saath?
- Kya chhota `n` (4 se neeche) bina kisi special case ke `NO` print karta hai?

[[code-tabs]]

C++ aur Java code line by line milte hain: entries ko 64-bit numbers ki tarah padho, `j` aur `i` par 2 loops, ek lookup, ek store ya check, aur jawab ke saath jaldi return. Dono pair ko 1 `int` me pack karte hain. Python ek tuple rakhta hai. JavaScript ek `Map` use karta hai. C hash karne ki jagah saare pairs ko total se sort karta hai.

> **Note:** Yahan kuch bhi map ke andar keys ke order par nahi tika. `unordered_map` aur `HashMap` ka koi defined iteration order nahi, aur hamara jawab walk ke order se aata hai, map se nahi. Isi wajah se hamara program same input ke liye hamesha same jawab print karta hai.

## Jaancho aur seekho

Chalo code ko Example 2, `1 5 5 9 2` par chalate hain. Total 6 par takkar dekho, jo ignore hoti hai, aur total 10 par takkar, jo jawab hai.

[[visual:twin-dry-run]]

Pair `(1, 2)` total 6 store karta hai. Pair `(1, 3)` phir 6 paata hai, par entry 1 share karta hai, to walk aage chalti hai aur kuch store nahi hota. Pair `(2, 3)` total 10 store karta hai. Pair `(1, 4)` `(2, 3)` ke saath 10 paata hai, aur 4 indices alag hain. Hum `YES` aur `2 3 1 4` print karte hain.

**Time complexity:** average O(n^2). `n = 1000` ke liye zyada se zyada `n(n − 1) / 2` = 499500 pairs, har ek me 1 map lookup aur zyada se zyada 1 store, har ek average O(1). Brute force ko lagbhag 1.25 · 10^11 checks chahiye.

**Space complexity:** map ke liye O(n^2), har alag total ki zyada se zyada 1 entry.

Dilchasp baatein:

- **Pairs ke jod ko akele pairs me badlo.** Brute force pairs ko pairs se compare karta hai. Map har pair ko ateet ke baare me 1 sawaal poochhne deta hai, jo lagbhag `n^2` ka factor gira deta hai.
- **Takkar matlab barabar values.** Agar same total wale 2 pairs ek entry share karte hain, to unki baaki entries barabar hain. Wahi 1 line poora proof hai ki 1 stored pair kaafi hai.
- **Overflow nakli matches bana sakta hai.** Aam taur par overflow galat number deta hai. Yahan wo usse bura karta hai: 2 alag totals ko barabar dikhata hai.
- **Stored pair hamesha sabse pehla hai.** Kyunki kuch bhi kabhi replace nahi hota, map ke baare me sochna aasaan hai: har total ke liye wo walk ka pehla pair rakhta hai, aur proof ko bas itna chahiye.
- **Checker test karne ka tareeka badal deta hai.** Hamara output kisi aur sahi program ke output se alag ho sakta hai, isliye tests rules check karte hain, 1 fixed jawab nahi.

Humne ise kaise test kiya:

- Brute force, jo pairs ka har jod try karta hai, ne har chhota test check kiya. Checker ne uske jawab maane tab bhi jab wo reference se alag the.
- "Sidon" tests me 1000 entries hain jinke saare pair totals alag hain, to jawab `NO` hai aur har pair dekhna padta hai. Wo 4-loop tareeke ko TLE se pakadte hain.
- "Wrap" tests me ±2 · 10^9 ke paas entries hain aur aise 2 pairs jinke asli totals theek 2^32 se alag hain. Wo `int` total ko nakli `YES` se pakadte hain.
- "Trap" tests me entries `x, y, y` hain aur baaki totals alag. Sirf barabar totals entry `x` share karte hain, to jawab `NO` hai. Wo us program ko pakadte hain jo pehle barabar total par ruk jaata hai.
- "Late" tests 1 jawab lagaate hain jo aakhri entry use karta hai, to walk ko lagbhag end tak jaana padta hai.
- Kai repeated values wale tests, aur 4 se kam entries wale tests, chhote cases check karte hain.

Aam galtiyan:

- Ek entry share karne wale 2 pairs maan lena.
- 2 entries ko 32 bits me jodna.
- Stored pair ko baad wale se replace karna aur phir sahi wala check karna bhool jaana.
- C++ me map ko `first[s]` se padhna, jo nakli pair `(0, 0)` insert karta hai.
- Java me `get` se aaye `null` ko `int` me unbox karna.
- Indices 0 se print karna, ya `k > l` print karna.

Is chapter ke related problems: `pair-sum-count` (diye gaye total wale pairs gino, value se count tak ka map) aur `subarray-sum-count` (prefix total se count tak ka map, wahi "ateet me dhoondho" wali walk).

Interview follow-ups:

- **Agar `n` bahut bada ho, jaise 2 · 10^5, par entries chhoti hon, maan lo `0 ≤ a_i ≤ V`?** Tab sirf `2V + 1` possible totals hain. Jawab na ho to har value zyada se zyada 3 baar aati hai, aur har total ke zyada se zyada 3 pairs ho sakte hain, kyunki jo pairs sab ek doosre ko chhoote hain wo ek star ya triangle banate hain. To jaise hi pehli `m` entries `3(2V + 1)` se zyada pairs dein, unke beech jawab hona hi chahiye, aur walk, jo entry `m + 1` padhne se pehle pehli `m` entries ke saare pairs khatam kar leti hai, use tab tak dhoondh leti hai. Walk O(V) pairs ke baad rukti hai, `n` chahe jo ho.
- **Agar saare jawab, ya jawabon ki ginti chahiye to?** Tab har total ke liye 1 pair kaafi nahi. Har total ke liye ek count, ya list, rakho, aur shared-entry cases dhyaan se sambhalo.
- **Agar 2 pairs ek entry share kar sakte hon to?** Tab pehla repeated total hi jawab hai, aur problem bahut aasaan hai.
- **Agar `a_i + a_j = a_k − a_l` chahiye to?** Ise `a_i + a_j + a_l = a_k` likho, ya sums 1 map me aur differences doosre me rakho, aur ek ko doosre me dhoondho.
- **Agar koi tumhare map ko dheema karne ke liye input banaye to?** Ye ek baad ke chapter ka anti-hash topic hai.

**Revision card:** saare pairs par chalo, `j` 1 se `n` tak, `i < j`; map total → pehla pair; takkar par, agar 4 indices alag hain to jawab, warna naya pair ignore; 1 stored pair kaafi hai, kyunki shared entry barabar values karwati hai aur tab baaki 2 entries khud ek jawab banati hain; totals 64 bits me; average O(n^2).

**Har pair ko map se ateet ke baare me 1 sawaal poochhne do, har total ke liye sirf pehla pair rakho, aur 64 bits me jodo.**
