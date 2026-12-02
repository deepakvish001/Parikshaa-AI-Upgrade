## Samasya

**`n` card taps `a[1..n]` (card numbers 1 se `10^12` tak) aur block ki lambai `w` di gayi hai, lagaatar `w` taps ke har block me alag cards ki ginti print karo: `n - w + 1` numbers. Kuch hidden tests is tarah bane hain ki plain C++ hash map, jo block khiskne par keys jodta aur erase karta hai, bahut dheema ho jaaye.**

```
Input:
7 3
5 8 5 5 2 8 2

Output:
2
2
2
3
2
```

Blocks hain `5 8 5`, `8 5 5`, `5 5 2`, `5 2 8` aur `2 8 2`, jinme 2, 2, 2, 3 aur 2 alag cards hain.

## Samasya samjho

**Ginti ka idea wo hai jo tum pehle use kar chuke ho.** Fixed sliding window chapter me S4 `exact-d-distinct-windows` ne `k` songs ki window ke liye count map rakha tha, aane wala song jodte hue aur jaane wala hataate hue, aur S4 `window-all-distinct-count` ne poocha tha ki kya window me koi repeat nahi hai. Yahan hum har block ke liye alag cards ki ginti print karte hain. **Twist tests me hai.** Wo ek plain `std::unordered_map<long long, int>` ke khilaaf bane hain jo har slide par ek key daalta aur **erase** karta hai. Erase karna use nahi bachata; jaisa hum dekhenge, ye haalat aur bigaadta hai.

Program ka dhaancha:

```
read n, w and the taps -> slide a block of w taps over the log, keeping counts -> print 1 number per block
```

### Input ke sawaal

- Kitne taps? **1 se 2 · 10^5 tak.**
- Block kitna lamba? **1 se `n` tak.** `w = 1` aur `w = n` dono allowed hain.
- Card number kitna bada? **1 se 10^12 tak.** `2^31 - 1` se aage, to 64 bits.
- Kya ek card kai baar tap kar sakta hai? **Haan,** ek hi block me ya alag blocks me.
- Kya blocks overlap karte hain? **Haan.** Block `s` aur block `s + 1` `w - 1` taps share karte hain.

### Output ke sawaal

- Kitni lines? **`n - w + 1`,** har block ki 1, order me. Hamesha kam se kam 1 hai.
- Har line par kya hai? **Us block me alag cards ki ginti,** 1 aur `w` ke beech.
- Kya output bada ho sakta hai? **Haan.** `n = 2 · 10^5` aur `w = 1` par 2 · 10^5 lines hain, to output 1 string me banao aur ek baar print karo.

> **Note:** Code se pehle blocks gino. Blocks taps 1, 2, ..., `n - w + 1` par shuru hote hain, to wo `n - w + 1` hain, `n - w` nahi aur `n` nahi. Pehla block tap `w` ke baad poora hota hai, to pehli line `w` taps ke baad print hoti hai, aur baaki `n - w` taps me se har ek ke baad 1 aur line.

## Hal tak pahuncho

Chalo kuch haath se karte hain.

**Example 1:** `w = 3`, taps `5 8 5 5 2 8 2` → `2 2 2 3 2`.

**Kyun ye example?** Card 5 3 baar aata hai. Jab block `5 8 5` se `8 5 5` par khiskta hai, ek 5 jaata hai par doosra 5 andar hai, to ginti nahi girni chahiye. Jab ye `8 5 5` se `5 5 2` par khiskta hai, akela 8 jaata hai, aur ginti girni chahiye. Jaane ke dono tarah ke case hote hain.

**Example 2:** `w = 4`, taps `1000000000000 7 1000000000000 999999999999` → `3`.

**Kyun ye example?** `w = n`, to theek 1 block aur 1 line hai. Ye sabse bada card number bhi use karta hai aur jaanchta hai ki same card ke 2 taps ek baar ginte hain.

**Example 3:** `w = 2`, taps `4 4 9 9 4 1` → `1 2 1 2 2`.

**Kyun ye example?** Card 4 block se poori tarah chala jaata hai (block `9 9` me koi 4 nahi) aur phir waapas aata hai (block `9 4`). Jo program 4 ko hataana bhool gaya wo block `9 9` ke liye 2 print karega. Aur waapas aane wala card 0 se phir gina jaana chahiye.

**Example 4:** `w = 3`, taps `85229 170458 85229 255687 170458` → `2 3 3`.

**Kyun ye example?** Har number 85229 ka multiple hai. 5 taps ke saath kuch dheema nahi, par isi tarah ke numbers, das hazaaron me, wahi hain jo anti tests plain C++ map ke khilaaf use karte hain.

Chalo Example 1 tap 1 se karte hain, current block ke liye count notebook `cnt` ke saath:

- Tap 1, card 5: `cnt = {5: 1}`.
- Tap 2, card 8: `cnt = {5: 1, 8: 1}`.
- Tap 3, card 5: `cnt = {5: 2, 8: 1}`. Pehla block poora: 2 keys, **2** print karo.
- Tap 4, card 5 aata hai: `{5: 3, 8: 1}`. Tap 1, card 5, jaata hai: `{5: 2, 8: 1}`. **2** print karo.
- Tap 5, card 2 aata hai: `{5: 2, 8: 1, 2: 1}`. Tap 2, card 8, jaata hai: uski ginti 0 hoti hai, to key hatao: `{5: 2, 2: 1}`. **2** print karo.
- Tap 6, card 8 aata hai: `{5: 2, 2: 1, 8: 1}`. Tap 3, card 5, jaata hai: `{5: 1, 2: 1, 8: 1}`. **3** print karo.
- Tap 7, card 2 aata hai: `{5: 1, 2: 2, 8: 1}`. Tap 4, card 5, jaata hai: ginti 0, hatao: `{2: 2, 8: 1}`. **2** print karo.

Observations:

- **Har slide block ko theek 2 taps se badalti hai.** 1 right se aata hai, 1 left se jaata hai. Beech ka sab wahi rehta hai.
- **Jawab 0 se upar count wali keys ki ginti hai.** Agar 0 wali keys hata di jaayein, to ye bas map ka size hai.
- **Card ka jaana hamesha jawab nahi ghatata.** Sirf aakhri copy ka jaana ghatata hai.
- **Jab tap `i` aata hai to jaane wala tap `i - w` hai.** 0-based indexes ke saath, jab index `i` aata hai aur `i ≥ w`, to index `i - w` jaata hai.

**Pehle ek galat mod.** "Jaane wale card ki ginti ghatao, aur map ka size print karo." Example 1 par tap 5 ke baad 8 ki ginti 0 hai, par uski key abhi bhi wahan hai, to size 3 hai aur program block `5 5 2` ke liye **3** print karta hai. **Par ye galat jawab deta hai!** Jawab 2 hai. 0 count wali key ek aisa card hai jo block me nahi hai. **Seekh: count map me "count 0" aur "key nahi" ka ek hi matlab hona chahiye. Ya to 0 par erase karo, ya ek alag `distinct` counter rakho jise theek tab badlo jab count 0 se 1 ya 1 se 0 hota hai.**

**Doosra galat mod.** Pehla block banao, phir taps `w + 1` se `n` tak "khiskao, phir print" loop chalao. Ye `n - w` lines print karta hai aur pehla block kabhi print nahi karta. **Seekh: pehla block bhi ek jawab hai. Banane ke baad print karo, ya 1 loop use karo jo `i ≥ w - 1` hone par hamesha print kare.**

**Teesra galat mod, jis par ye chapter hai.** Loop sahi hai, par map plain `unordered_map<long long, int>` hai. Anti tests par ye 1 second ki limit ke saamne 12.8 se 18.5 seconds chalta hai. Kyun, ye hum optimal hisse me dekhenge.

### Brute force

Har block ke liye uske `w` cards ek naye set me daalo aur set ka size print karo:

```
for s in 0 .. n-w:
    seen = empty set
    for i in s .. s+w-1: add a[i] to seen
    print size of seen
```

Ye saaf sahi hai. Ye `(n - w + 1) · w` inserts karta hai. `n = 2 · 10^5` aur `w = 10^5` ke liye ye lagbhag `10^10` inserts hain, har ek me tree ya hash ka ek step. `std::set` wala hamara C++ version us test par 30 seconds se zyada chalta hai. Barbaadi saaf hai: block `s + 1` block `s` ke saath `w - 1` taps share karta hai, aur brute force un sabko phir se banata hai.

### Optimal

Block ko khiskao aur counts update karo:

```
for i in 0 .. n-1:
    cnt[a[i]] += 1
    if i >= w:
        cnt[a[i - w]] -= 1
        if cnt[a[i - w]] == 0: erase a[i - w]
    if i >= w - 1:
        print size of cnt
```

O(n) map operations: har tap par 1 insert ya update, zyada se zyada 1 update aur 1 erase.

**Plain C++ map yahan kyun haarta hai.** gcc ki libstdc++ me `std::hash<long long>` identity hai, aur `B` buckets wala map key `x` ko bucket `x mod B` me rakhta hai, jahan `B` ek fixed list ka prime hai. Judge ke g++ (13.3, `-O2 -std=c++17`) par list chalti hai `..., 20753, 42043, 85229, 172933, ...`, aur jab map ka size current prime se aage jaata hai to wo agle prime par chala jaata hai. Is problem ke liye 2 aur facts matter karte hain:

1. **Bucket count kabhi neeche nahi aata.** Keys erase karne se table chhoti nahi hoti. Jab ek block me 42043 se zyada alag cards aa gaye, map program ke ant tak 85229 buckets rakhta hai.
2. **Nayi keys apne bucket ke aage jaati hain.** 1 bucket me sabse nayi key pehle hai aur sabse purani aakhir me.

Ab anti tests: har card number 85229 ka multiple hai, blocks lambe hain (43000 se 60000 taps), aur cards ek fixed cycle me ghoomte hain taaki har block me `w` alag cards hon. Har key `0 mod 85229` hai, to sab bucket 0 me rehti hain, lagbhag `w` nodes ki 1 linked list. Phir har slide par:

- Aane wale card ka **insert** poori chain chalta hai ye jaanchne ke liye ki wo naya hai (wo naya hai: wo kuch der pehle block se gaya tha).
- Jaane wale card ka **find** us tak chalta hai, aur jaane wala card block me **sabse purana** hai, to wo chain ke bilkul ant me hai.
- **Erase** ko singly linked list se node alag karni hoti hai, jiske liye usse pehle wali node chahiye; libstdc++ wo node bucket ko shuru se phir chal kar dhoondhta hai.

To har slide lagbhag `w` nodes ki 3 walks ki padti hai, har step par ek 64-bit `mod` ye jaanchne ke liye ki bucket kahan khatam hota hai. anti-1 ke liye ye lagbhag `28000 slides · 3 · 50000 ≈ 4 · 10^9` node steps hain. "Erase-heavy" theek bura case hai: jo keys jaati hain wo sabse gehri hain.

**Tests cycle kyun use karte hain.** Anti generator 85229 ke `d` alag multiples random order me chunta hai aur wahi order dohraata hai: tap `i` cycle ka card `i mod d` hai. `d > w` ke saath koi bhi lagaatar `w` taps `w` alag cards hain, to map me hamesha theek `w` keys hain, kabhi kam nahi. Aur tap `i` par aane wala card pichhli baar tap `i - d` par aaya tha, jo jaane wale tap `i - w` se pehle hai, to wo hamesha bilkul nayi key hai: insert use dhoondh kar jaldi kabhi nahi rukta. Har slide sabse mehngi tarah ki hai: 1 poori-chain insert, 1 poori-chain find aur 1 poori-chain erase.

Hamare judge par naapa gaya (1 second limit):

| test | taps | block `w` | cycle me alag cards | plain `unordered_map` | splitmix64 map |
|---|---|---|---|---|---|
| anti-1 | 78000 | 50000 | 78000 | 18.5 s | 19 ms |
| anti-2 | 78000 | 45000 | 50000 | 16.8 s | 19 ms |
| anti-3 | 75000 | 60000 | 75000 | 18.1 s | 17 ms |
| anti-4 | 70000 | 43000 | 46000 | 12.8 s | 17 ms |

anti-4 sabse chhota block hai jo abhi bhi kaam karta hai: 43000 alag cards 42043 se bas aage hain, to map 85229 buckets tak pahunchta hai. 40000 ka block map ko 42043 buckets par rakhta, jahan 85229 ke multiples phail jaate, aur hamla fail ho jaata. Hamlawar ko prime list aur map ka size dono jaanna hota hai, aur yahan statement size bata deta hai: wo `w` hai.

> **Note:** 85229 aur 42043 hamare judge par gcc 13 ki libstdc++ ke facts hain, har judge ka vaada nahi. Doosre versions aur doosri libraries doosre primes ya badhne ke doosre niyam use kar sakti hain. Jo aage jaata hai wo aadat hai: agar tests tumhari keys chun sakte hain, to unhe tumhare buckets mat chunne do.

**C++ me fix: aisa hash jise tests pehle se na jaan sakein.** Har key ko splitmix64 se milao, pehle clock ka ek offset jod kar:

```cpp
struct SplitMixHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long OFFSET =
            chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + OFFSET);
    }
};

unordered_map<long long, int, SplitMixHash> cnt;
cnt.reserve(w + 1);
for (int i = 0; i < n; i++) {
    cnt[a[i]]++;
    if (i >= w) {
        auto it = cnt.find(a[i - w]);
        if (it->second == 1) cnt.erase(it);
        else it->second--;
    }
    if (i >= w - 1) out += to_string(cnt.size()) + '\n';
}
```

Mixing ke baad 85229 ke multiples random numbers jaise bartaav karte hain, har bucket me lagbhag 1 key hoti hai, aur har walk ek ya 2 step ki hai. `reserve(w + 1)` kaafi hai, kyunki map me ek saath `w + 1` se zyada keys kabhi nahi hotin: block ke `w` plus wo ek jo jaane wale ke erase hone se pehle aata hai. Ye rehashing bachata hai, par akela ye bachaav nahi hai: ye bas ek aur jaana-maana prime chunta hai.

Dhyan do ki jaane wala card hamesha map me hai, kyunki wo block me hai. To `cnt.find(a[i - w])` kabhi `end()` nahi lautata, aur `it->second` safe hai. Iterator se erase karna, `cnt.erase(it)`, key se doosra lookup bachata hai.

**Doosra fix: koi hashing hi nahi.** Hamara C solution card numbers ko compress karta hai. Taps copy karo, copy sort karo, duplicates hatao; ab har card number ka 0 se `d - 1` tak ka ek index hai, binary search se mila. Phir counts `d` size ke ek seedhe `int` array me rehte hain, aur slide 2 array updates aur ek `distinct` counter hai:

```cpp
vector<long long> s(a);
sort(s.begin(), s.end());
s.erase(unique(s.begin(), s.end()), s.end());
vector<int> id(n), c(s.size(), 0);
for (int i = 0; i < n; i++) id[i] = lower_bound(s.begin(), s.end(), a[i]) - s.begin();
int distinct = 0;
for (int i = 0; i < n; i++) {
    if (c[id[i]]++ == 0) distinct++;
    if (i >= w && --c[id[i - w]] == 0) distinct--;
    if (i >= w - 1) out += to_string(distinct) + '\n';
}
```

Sort ek baar O(n log n) leta hai; slide bina kisi hash ke har tap par O(1) hai, to koi input ise dheema nahi kar sakta. `distinct` tab badhta hai jab count 0 se 1 hota hai aur tab ghatta hai jab 1 se 0; ye wahi 0 par erase wala niyam hai, counter ki tarah likha.

**Java.** `HashMap<Long, Integer>` anti tests ko lagbhag 0.15 seconds me jhel leta hai. Iski table ka size 2 ki power hai aur ye hash ko `h ^ (h >>> 16)` se milata hai, to 85229 ke multiples phail jaate hain, aur Java 8 se 8 se zyada entries wala bucket red-black tree ban jaata hai. `HashMap` par `remove` ek normal lookup hai, lambi list ke shuru se walk nahi.

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * w + 2);
for (int i = 0; i < n; i++) {
    cnt.merge(a[i], 1, Integer::sum);
    if (i >= w) {
        long y = a[i - w];
        int c = cnt.get(y);
        if (c == 1) cnt.remove(y);
        else cnt.put(y, c - 1);
    }
    if (i >= w - 1) out.append(cnt.size()).append('\n');
}
```

`int c = cnt.get(y)` `Integer` ko `int` me unbox karta hai, aur phir `c == 1` numbers compare karta hai. Agar tum iski jagah 2 boxed counts ko `==` se compare karte, jaise `cnt.get(y) == cnt.get(z)`, to tum object references compare karte, jo `Integer` cache ki wajah se sirf -128 se 127 tak sanyog se kaam karta hai. Wo jaal is chapter ke `same-count-registers` ka vishay hai. Boxing time bhi leti hai: har `merge` aur `put` 127 se upar ek naya `Integer` bana sakta hai.

**Python aur JavaScript.** `del` ke saath Python `dict` in keys ko lagbhag 55 ms me sambhalta hai: ye integer ko `x mod (2^61 - 1)` par hash karta hai aur 2 ki power wali table ko upar ke bits ke saath probe karta hai, to 85229 ke multiples phail jaate hain. Number keys aur `delete` ke saath JavaScript `Map` lagbhag 85 ms leta hai. `10^12` tak ke card numbers JavaScript Numbers me theek hain.

**Complexity boxes.** Brute force O(n · w) hai. Compress karke khiskana O(n log n) hai. Achhe hash map wali slide expected O(n) hai. Anti tests par plain map practice me O(n · w) hai, lagbhag brute force jitna dheema, aur in tests par usse bhi dheema.

## Code likho

Sanity checks:

- Kya count 0 hone par key erase hoti hai (ya `distinct` counter use hota hai)?
- Kya jaane wala tap `a[i - w]` hai, jo sirf `i ≥ w` par hataaya jaata hai?
- Kya pehli line `i = w - 1` par print hoti hai, taaki `n - w + 1` lines hon?
- Kya card numbers 64-bit me padhe jaate hain?
- Kya C++ map ke paas custom hash hai, ya koi hash hi nahi?
- Kya output 1 string me banta hai? 2 · 10^5 tak lines.

**Loop ke andar order.** Jaane wale ko hataane se pehle aane wala tap jodna safe hai: map thodi der `w + 1` taps rakhta hai, phir kuch print hone se pehle jaane wala hat jaata hai. Pehle hataana aur baad me jodna bhi utna hi sahi hai. Matlab ki baat ye hai ki print dono ke baad aaye.

**Compressed version haath se.** Example 3 par, taps `4 4 9 9 4 1` aur `w = 2`, sorted alag cards `1 4 9` hain, to card 1 ko index 0, card 4 ko index 1 aur card 9 ko index 2 milta hai. Taps ban jaate hain `1 1 2 2 1 0`. Count array `0 0 0` se shuru hota hai. Taps 1 aur 2 ke baad ye `0 2 0` hai, `distinct = 1`: 1 print karo. Tap 3 index 2 jodta hai (`distinct = 2`) aur tap 1, index 1, ko 2 se 1 karta hai: 2 print karo. Tap 4 index 2 phir jodta hai aur tap 2, index 1, ko 1 se 0 karta hai, to `distinct = 1`: 1 print karo. Tap 5 index 1 ko 0 se 1 par waapas laata hai (`distinct = 2`) aur index 2 ko 2 se 1 karta hai: 2 print karo. Tap 6 index 0 jodta hai (`distinct = 3`) aur tap 4, index 2, ko 1 se 0 karta hai (`distinct = 2`): 2 print karo. Output `1 2 1 2 2` milta hai.

**Apne map ki ye kamzori kaise jaancho.** `1, 2, 3, ...` daalo aur jab bhi badle `bucket_count()` print karo, taaki tumhare compiler ki prime list mile. Phir aisa log banao jiske card numbers us prime ke multiples hon jahan tumhara block size pahunchta hai, block se lambi cycle me, aur apna program time karo. Ye anti tests aise hi bane; `gen.py` ke upar ka comment primes aur times likhta hai.

**Brute force ke khilaaf bhi test karo.** 10 taps tak, 1 se 4 tak ke cards aur 1 se `n` tak har `w` wala chhota random test "no erase" bug aur "pehla block gaayab" bug turant pakad leta hai, kyunki chhoti card range me cards hamesha jaate aur waapas aate hain.

**Contest me ise aate hue dekhna.** Poochho: kya key default hash wala integer hai; kya ye gcc par C++ hai; kya map bada hota hai (yahan ye `w` tak keys rakhta hai); kya koi mera code padh kar uske khilaaf tests likh sakta hai? Bade `w` aur hash map wali sliding window ek classic nishaana hai, kyunki hamlawar theek jaanta hai ki map kitni keys rakhega.

[[code-tabs]]

5 references wahi slide karte hain. C++ splitmix64 map use karta hai, Java ek `HashMap<Long, Integer>`, Python ek `dict`, JavaScript ek `Map`, aur C numbers ko compress karke array me ginta hai. Har ek wahi lines print karta hai aur anti tests 0.2 seconds se kaafi kam me khatam karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur blocks aur erase hui keys dekhte hain.

[[visual:turnstile-blocks-dry-run]]

Pehle 2 blocks me 2 cards rehte hain. Jab tap 2 jaata hai, aakhri 8 chala jaata hai aur uski key erase hoti hai. Taps 4 se 6 ke block me 3 cards hain, aur jab tap 4 jaata hai, aakhri 5 bhi chala jaata hai.

**Time complexity:** achhe hash ke saath expected O(n), kyunki har tap phaili hui keys par constant map operations karta hai. Compress-and-slide version sort ke liye O(n log n), phir O(n) hai. Anti tests par plain map practice me O(n · w) hai.

**Space complexity:** map ke liye O(w), kyunki ye zyada se zyada `w + 1` keys rakhta hai, plus input ke liye O(n) (aur C version me compressed indexes ke liye O(n)).

Dilchasp observations:

- **Erase karne se badhna waapas nahi hota.** libstdc++ apna sabse bada bucket count rakhta hai, to jo map ek baar bada tha wo hamle ke laayak rehta hai.
- **Erase-heavy insert-only se bura hai.** Jaane wali key sabse purani hai, apni chain ke ant me, aur use erase karne ke liye usse pehle wali node chahiye, jo phir chal kar milti hai.
- **Hamlawar tumhare map ka size jaanta hai.** Window problem me ye lagbhag `w` hai, to wo jaanta hai ki tum kis prime tak pahunchoge.
- **Compression ek bina hash ka map hai.** Jab saari keys pehle se pata hon, unhe sort karke har ek ko chhota index milta hai aur baaki array karta hai.
- **"Count 0" ka matlab "absent" hona chahiye.** Slide ki poori sahi-ness yahi ek niyam hai.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha.
- Samples 1 aur 3, aur `1 1 1 2 2 2`, me aise cards hain jo poori tarah chale jaate hain, jo "no erase" pakadte hain.
- 1 se zyada block wala har test gaayab pehli line pakadta hai; `w = n` aur `w = 1` poore size par bhi test hote hain.
- 1 ke paas `4294967297` 32-bit card numbers pakadta hai.
- 85229 ke multiples ke 43000 se 60000 ke blocks wale 4 anti tests plain `unordered_map` pakadte hain (12.8 s se 18.5 s, limit 1 s).
- `n = 2 · 10^5`, `w = 10^5` har block dobara banane wala brute force pakadta hai (30 s se zyada).

Aam galtiyan:

- Count ko 0 tak ghataana aur key chhod dena, phir map ka size print karna.
- `n - w` lines print karna (pehla block bhoolna) ya `n` lines (block poora hone se pehle print karna).
- `a[i - w]` ki jagah `a[i - w + 1]` hataana.
- Jab tests dushman ho sakte hain tab plain `unordered_map<long long, int>`, `reserve` ke saath ya bina.
- Java me boxed `Integer` counts ko `==` se compare karna.

Interview follow-ups:

- **Agar blocks ki lambai alag hoti, jaise "zyada se zyada `d` alag cards wala sabse lamba block"?** Wo variable sliding window hai: wahi count map aur 0 par erase ka niyam, ek left pointer ke saath jo keys ki ginti `d` se aage jaane par khiskta hai.
- **Agar numbers zyada se zyada 10^6 hote?** Tab card number se indexed array map ki jagah le leta: na hash, na sort.
- **Agar 10^5 sawaal hote "taps `l` aur `r` ke beech kitne alag cards"?** Har sawaal ki alag lambai slide ko bekaar kar deti hai; uske liye sawaalon ki offline sorting aur Fenwick tree, ya Mo's algorithm chahiye.
- **Kya hash map me erase se bacha ja sakta hai?** Haan: ek `distinct` counter rakho aur keys ko 0 par chhod do. Tab map ab tak dekhe har card tak badh sakta hai, jo yahan memory ke liye theek hai, par anti tests phir bhi inserts aur finds ke through plain map ko chot pahunchate hain.
- **Kya plain map ke saath chhota `w` safe hai?** Aam taur par nahi. `w = 30000` ke saath map 42043 buckets par rukta hai, aur hamlawar bas 42043 ke multiples use karega. Har size ka apna prime hai; sirf anjaan hash hi ye chunaav chheenta hai.
- **`erase(key)` ki jagah `erase(it)` kyun?** Key se erase ek doosri search karta hai. Achhe hash ke saath ye mushkil se matter karta hai; bure ke saath ye walking dugni kar deta hai.

**Revision card:** aane wala card jodo, jaane wala ghatao aur 0 par erase karo, size print karo, `n - w + 1` baar; C++ me clock offset ke saath splitmix64 hash, ya compress karke array use karo; erase karne se libstdc++ ke buckets kabhi chhote nahi hote.

**Window un keys par khiskti hai jo tum nahi chunte: pakka karo ki har key ka bucket bhi unke chunne ki cheez na ho.**
