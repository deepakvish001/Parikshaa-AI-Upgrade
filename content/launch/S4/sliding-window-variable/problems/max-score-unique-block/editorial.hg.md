## Samasya

**`n` quiz rounds ke points `p[1..n]` diye hain, sab kam se kam 1. Lagaataar rounds ka wo block dhoondho jisme koi score do baar nahi aata aur jiska total jitna ho sake utna bada hai. Wo total print karo.**

```
Input:
7
4 1 2 1 50 50 7

Output:
57
```

Aakhri 2 rounds, 50 aur 7, ke scores alag hain aur total 57 hai. Bina repeat ke lambe blocks bhi hain, jaise `4 1 2` aur `2 1 50`, par unke total sirf 7 aur 53 hain. Koi block dono 50 nahi rakh sakta.

## Samasya samjho

Turant code par mat koodo. Ye problem ek mashhoor problem jaisi dikhti hai, aur farak theek wahi hai jahan log phisalte hain.

- **Block lagaataar rounds ka hissa hai.** Rounds 3 se 6 ek block hai; rounds 3, 4 aur 6 nahi.
- **Block allowed hai jab uske saare scores alag hon.** Block ke andar kahin bhi ek score do baar aaye, chahe door door, to block bahar.
- **Hum total maximise karte hain, lambai nahi.** Mashhoor problem bina repeat ka sabse lamba block poochhti hai. Yahan bade scores ka chhota block chhote scores ke lambe block ko hara sakta hai.
- **Har score kam se kam 1 hai.** Koi zero nahi aur koi negative score nahi. Yahi baat hal ko aasaan banayegi.

Ye raha Sample 1, har round ke number ke saath:

| round | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| points | 4 | 1 | 2 | 1 | 50 | 50 | 7 |

Score 1 rounds 2 aur 4 me aata hai, to koi allowed block dono nahi rakhta. Score 50 rounds 5 aur 6 me aata hai, jo padosi hain, to koi allowed block dono nahi rakhta, aur league 2 hisson me kat jaati hai: rounds 1 se 5, aur rounds 6 se 7. Doosre hisse me `50 7` allowed hai aur total 57 hai. Pehle hisse me best `2 1 50` hai 53 ke saath.

> **Note:** Interview me jab problem kisi jaani pehchaani jaisi lage, to zor se bolo ki kya optimise ho raha hai: "sabse lamba" ya "sabse bada total". Mashhoor version ka code bina ye badle ki wo kya milata hai dobara use karna is problem me fail hone ka sabse aam tareeka hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and p[1..n] -> walk the rounds once with a window, a set and a running total -> print 1 total
```

### Input ke sawaal

- Kitne rounds? **1 se 2 · 10^5 tak.**
- Score kitna bada? **1 se 10^9 tak.** Hamesha positive.
- Kya scores repeat ho sakte hain? **Haan,** aur poori baat yahi hai. Wo bagal me bhi repeat ho sakte hain aur door bhi.
- Kya saare scores same ho sakte hain? **Haan.** Tab har allowed block ek akela round hai.

### Output ke sawaal

- Kya print karna hai? **1 integer: sabse bada total.**
- Sabse chhota mumkin jawab kya hai? **Sabse bada akela score,** kyunki 1 round ka block hamesha allowed hai.
- Jawab kitna bada ho sakta hai? `2 · 10^5` tak alag scores, har ek `10^9` tak, to lagbhag `2 · 10^14`. Ek `int` sirf `2,147,483,647` tak rakhta hai, to `10^9` ke paas ke 3 scores hi use tod dete hain. **Running total aur best total ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch leagues haath se try karte hain.

**Example 1:** Sample 1, `p = 4 1 2 1 50 50 7` → `57`.

**Kyun ye example?** Sabse lambe allowed blocks me 3 rounds hain, aur best block me sirf 2. Jo hal sabse lamba block dhoondhta hai wo 7 ya 53 print karta hai, kabhi 57 nahi. Doosra 50 bhi window se ek saath 3 rounds bahar karta hai.

**Example 2:** Sample 2, `p = 8 8 8 8 8` → `8`.

**Kyun ye example?** 2 rounds ka har block 8 repeat karta hai, to window kabhi 1 round se zyada nahi rakh sakti. Ye wo case check karta hai jahan window har step par shrink hoti hai.

**Example 3:** Sample 3, `p = 1000000000 999999999 1000000000 999999998` → `2999999997`.

**Kyun ye example?** Rounds 2 se 4 allowed hain aur total `2999999997` hai, jo `2^31 - 1 = 2147483647` se zyada hai. 32-bit total yahan galat jawab deta hai, ek aise test par jo tum dekh sakte ho.

**Example 4:** `p = 1 2 3 4 5 6 6 90` → `96`.

**Kyun ye example?** Pehle 6 rounds sab alag hain, total 21 ka ek lamba block. Best block `6 90` hai, 2 rounds total 96 ke saath. "Sabse lamba" aur "sabse bada" ka farak bada hai aur saaf dikhta hai.

Chalo round 1 se shuru karte hain aur Example 1 haath se karte hain, pehle slow tareeke se. Har shuruaati round ke liye hum block ko right badhate hain, points jodte hain, aur us pehle score par rukte hain jo block me pehle se hai:

- Round 1 se shuru: `4`, `4 1`, `4 1 2` totals 4, 5, 7 ke saath. Round 4 1 repeat karta hai. Ruko. Ab tak best 7.
- Round 2 se shuru: `1`, `1 2` totals 1, 3 ke saath. Round 4 1 repeat karta hai. Ruko.
- Round 3 se shuru: `2`, `2 1`, `2 1 50` totals 2, 3, 53 ke saath. Round 6 50 repeat karta hai. Best 53.
- Round 4 se shuru: `1`, `1 50` totals 1, 51 ke saath. Round 6 50 repeat karta hai.
- Round 5 se shuru: `50`. Round 6 50 repeat karta hai.
- Round 6 se shuru: `50`, `50 7` totals 50, 57 ke saath. League khatam. Best 57.
- Round 7 se shuru: `7`.

Sabse bada total 57 hai.

Observations:

- **Allowed block ke andar ka block allowed hai.** Rounds hatane se repeat paida nahi ho sakta. To ek baar block me repeat aa gaya, to use rakhne wale har lambe block me wahi repeat hai, aur upar har walk pehle repeat par ruk sakti thi.
- **Stops sirf right jaate hain.** Start 1 round 4 par ruka, start 3 round 6 par, start 6 ant par. Start ko right le jaana pehle repeat ko sirf aur door dhakel sakta hai.
- **Fixed end ke liye sabse lambe allowed block ka total sabse bada hai.** Saare scores positive hain. Round `r` par khatam hone wala har allowed block `r` par khatam hone wale sabse lambe block ke andar baitha hai, to sabse lamba block wo har score jodta hai jo baaki jodte hain, aur zyada bhi. To har end ke liye hume sirf 1 block chahiye: sabse left start wala.
- **"Sabse lamba" sirf yahi madad karta hai.** Fixed end ke liye sabse lamba matlab best. Alag ends ke beech nahi: `2 1 50` `4 1 2` jitna lamba hai par 46 points behtar, aur `50 7` dono se chhota hai aur dono se behtar.

To plan: har end `r` ke liye sabse left start `l` dhoondho jisse `p[l..r]` me koi repeat na ho, `p[l..r]` ka total lo, aur saare `r` par sabse bada total rakho.

**Pehle ek galat raasta.** Ye "bina repeat value ka sabse lamba block" ke itna paas hai ki haath wahi code utha leta hai: set ke saath window, aur `best = max(best, r - l + 1)`. Total print karne ke liye hum us window ka total rakhte hain jisne record banaya. Example 1 par lambai 3 ki pehli window `4 1 2` hai total 7 ke saath, aur baad ki koi window usse lambi nahi, to ye 7 print karta hai. **Lekin ye galat jawab hai!** Jawab 57 hai. **Seekh: window wahi tool hai, par har step par tum kya record karte ho wahi tay karta hai ki tum kaunsi problem hal kar rahe ho. Wahi cheez milao jiske baare me sawaal hai: yahan total.**

**Doosra galat raasta.** `best = max(best, s)` theek karne ke baad, koi shrink ko aise likhta hai "`p[l]` ko set se hatao, `l` badhao", aur running total bhool jaata hai. Example 1 par total 4 aur pehle 1 ko unke jaane ke baad bhi rakhta hai, phir pehle 2, 1 aur 50 ko unke jaane ke baad, to ant me usme `4 + 1 + 2 + 1 + 50 + 50 + 7 = 115` hai, poori league ka jod. Ye 115 print karta hai. **Lekin ye galat jawab hai!** **Seekh: window ke paas state ke 2 tukde hain, set aur total. Har baar round andar aaye to dono badalte hain; har baar round jaaye to dono wapas badalte hain.**

**Teesra galat raasta, type me.** Loop sahi hai aur total ek `int` hai. Example 3 par window `999999999 1000000000 999999998` ka total `2999999997` hai, jo 32 bits me ghoom kar `-1294967299` ban jaata hai. Best pehle wale `1999999999` par hi rehta hai, aur program wahi print karta hai. **Seekh: type chunne se pehle sabse bada total likho. Yahan wo lagbhag `2 · 10^14` hai.**

### Brute force

Seedha tareeka slow haath wala run hai: har round se ek block shuru karo, naya set aur total rakho, right badhao, aur pehle repeat par ruko.

```
best = 0
for i = 1 .. n:
    seen = empty set, total = 0
    for j = i .. n:
        if p[j] in seen: break
        seen.add(p[j]), total += p[j]
        best = max(best, total)
print best
```

Ye saaf taur par sahi hai: ye har allowed block dekhta hai, kyunki `break` sirf wahi blocks chhodta hai jinme repeat hai. Ye 64-bit total use karta hai.

Ye kitna slow hai? Jab scores aksar repeat hon, walks chhoti hain aur brute force jaldi hai. Jab scores kam repeat hon, walks lambi hain. Saare scores alag hon to har start ki walk league ke ant tak jaati hai: `n · (n + 1) / 2` set steps. `1.3 · 10^5` alag scores ke liye lagbhag `8 · 10^9` steps, aur C++ version 1 second ki limit ke saamne 20 seconds se zyada chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Round `i + 1` ki walk rounds `i + 1` se stop tak ka set aur total phir se banati hai, jo round `i` ki walk ke paas pehle se tha. 2 windows me sirf round `i` ka farak hai. To dobara shuru karne ki jagah hum purane set se round `i` hata sakte hain aur uske points ghata sakte hain.

### Optimal

**1 window** `p[l..r]` rakho, uske andar ke scores ka hash set `seen`, aur running total `s`. `r` ko pehle round se aakhri tak chalao. Har naye `r` ke liye:

1. **Jagah banao:** jab tak `p[r]` pehle se `seen` me hai, `p[l]` ko `seen` se hatao, `p[l]` ko `s` se ghatao, aur `l` ko 1 right le jao.
2. **Badhao:** `p[r]` ko `seen` aur `s` me jodo.
3. **Record karo:** `best = max(best, s)`.

Step 1 ke baad `p[r]` ki purani copy ja chuki hai, apne se pehle ke har round ke saath. To `l` same score wale pichhle round se theek 1 aage hai (ya jahan pehle se tha, agar wo round pehle hi ja chuka tha). Tab window `p[l..r]` `r` par khatam hone wala sabse lamba allowed block hai, aur `s` uska total hai, jo teesre observation se `r` par khatam hone wale kisi bhi allowed block ka sabse bada total hai.

Chalo Example 1 ko 0-based indexes ke saath chalate hain, jaise code me.

| r | p[r] | hataaye | window | s | best |
|---|---|---|---|---|---|
| 0 | 4 | kuch nahi | 0..0 | 4 | 4 |
| 1 | 1 | kuch nahi | 0..1 | 5 | 5 |
| 2 | 2 | kuch nahi | 0..2 | 7 | 7 |
| 3 | 1 | index 0 (4), index 1 (1) | 2..3 | 3 | 7 |
| 4 | 50 | kuch nahi | 2..4 | 53 | 53 |
| 5 | 50 | index 2 (2), index 3 (1), index 4 (50) | 5..5 | 50 | 53 |
| 6 | 7 | kuch nahi | 5..6 | 57 | 57 |

Jawab 57 hai. Row 3 dekho: jo 1 repeat hai wo index 1 par hai, aur use hatane ke liye window ko index 0 bhi hatana padta hai, jiska score 4 hai aur jo repeat hai hi nahi. Block lagaataar hissa hai, to hum kisi round ko phaand nahi sakte. Row 5 dekho: window saare 3 rounds kho deti hai aur naya 50 aane se pehle uska total 53 se 0 par gir jaata hai.

> **Note:** 3 steps ka order maayne rakhta hai. `p[r]` ko set me jodne se **pehle** jagah banao, warna set sochega ki `p[r]` khud ko repeat kar raha hai. Jodne ke **baad** record karo, warna `r` par khatam hone wala block kabhi milaaya hi nahi jaata.

**Ye tez kyun hai?** Har round window me ek baar aata hai (jab `r` us tak pahunchta hai) aur zyada se zyada ek baar jaata hai (jab `l` use paar karta hai). `r` `n` baar chalta hai aur `l` kul milakar zyada se zyada `n` baar. `while` loop poore run me zyada se zyada `n` steps karta hai, har round par nahi. Har step 1 hash set operation hai, average `O(1)`, to poora run `O(n)` hai.

**C++.**

```cpp
unordered_set<long long> seen;
seen.reserve(2 * n);
int l = 0;
long long s = 0, best = 0;
for (int r = 0; r < n; r++) {
    long long x = p[r];
    while (seen.count(x)) {
        seen.erase(p[l]);
        s -= p[l];
        l++;
    }
    seen.insert(x);
    s += x;
    best = max(best, s);
}
```

`seen.count(x)` 1 hai agar `x` window me hai aur 0 agar nahi. `seen.reserve(2 * n)` har score ke liye ek saath jagah banata hai, taaki badhte waqt set baar baar dobara na bane. `s` aur `best` `long long` hain, aur scores bhi, to koi jod 32 bits me nahi hota.

**Java.**

```java
HashSet<Integer> seen = new HashSet<>();
int l = 0;
long s = 0, best = 0;
for (int r = 0; r < n; r++) {
    int x = p[r];
    while (seen.contains(x)) {
        seen.remove(p[l]);
        s -= p[l];
        l++;
    }
    seen.add(x);
    s += x;
    best = Math.max(best, s);
}
```

Scores `int` me aate hain (zyada se zyada `10^9`), to array `int[]` ho sakta hai, par `s` aur `best` `long` hain. `s += x` jodne se pehle `x` ko chauda karta hai, to ye safe hai. `seen.remove(p[l])` ek `int` deta hai, jise Java `Integer` me box karke value se hatata hai; `HashSet` me `List` ki tarah confuse karne wala koi `remove(int index)` nahi hai.

**Ye sahi kyun hai?** Ek end `r` fix karo aur maan lo `L(r)` sabse left start hai jiske liye `p[L(r)..r]` me koi repeat nahi. Pehle observation se, `L(r)` se `r` tak ka har start allowed block deta hai aur `L(r)` se pehle ka koi start nahi. Scores positive hain, to unme `p[L(r)..r]` ka total sabse bada hai. Saath hi `L(r + 1) ≥ L(r)`, kyunki `r + 1` par khatam hone wale allowed block me same start wala `r` par khatam hone wala allowed block hai. Loop step `r` me `l = L(r - 1)` ke saath aata hai, aur `p[l..r - 1]` me koi repeat nahi. `p[r]` jodna sirf `p[r]` ka hi repeat bana sakta hai, aur `while` left se rounds theek tab tak hatata hai jab tak `p[r]` ki purani copy na chali jaaye. Ye pehla `l` hai jahan `p[l..r]` me koi repeat nahi, to `l = L(r)`, aur `s` uska total hai. Saare `r` par maximum lena saare allowed blocks par best total deta hai.

**"Last seen" ke saath tez shrink.** Rounds ko ek ek karke hatane ki jagah, hum har score ke liye wo index store kar sakte hain jahan wo aakhri baar dikha, aur kood sakte hain: `l = max(l, last[p[r]] + 1)`. Tab `p[l..r]` ka total prefix sum array se aata hai: `pre[r + 1] - pre[l]`. Is version me andar koi loop nahi, par kul kaam utna hi hai, `O(n)`, aur prefix array chahiye. Set wala version lesson ka template rakhta hai; dono theek hain.

**Agar scores 0 ya negative ho sakte to?** Tab teesra observation toot jaata. Negative score ke saath `r` par khatam hone wale sabse lambe allowed block me ek bada negative round ho sakta hai jise chhota block chhod deta, to `r` par khatam hone wala best block hamesha sabse lamba nahi. Window tab bhi starts ki allowed range dhoondhti, par hume us range ke andar best total chahiye hota, jo "sliding range par minimum prefix sum" hai, monotonic deque ka kaam. Yahan saare scores kam se kam 1 hain, to seedha version kaafi hai.

**Complexity boxes.** Brute force `O(n^2)` hai. Sorting madad nahi kar sakti, kyunki rounds ka order hi blocks tay karta hai. Har end ke liye "kya ye block repeat karta hai?" par binary search ko ek check chahiye jo `O(length)` leta hai, to ye behtar nahi. `O(n)` sabse achha mumkin hai, kyunki har score padhna hai, aur window wahan pahunchti hai kyunki starts sirf aage badhte hain.

## Code likho

Agar table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `while` loop `p[r]` ko set me jodne se **pehle** chalta hai?
- Kya wo `p[l]` ko set se hatata hai **aur** `s` se ghatata hai?
- Kya wo `while` hai, taaki kai rounds ek saath ja sakein?
- Kya `best` total se update hota hai, lambai se nahi?
- Kya `s` aur `best` 64-bit hain?
- Kya input tez padha ja raha hai? 2 · 10^5 numbers ke liye C++ me `ios::sync_with_stdio(false)` aur Java me `In` class chahiye.

**Input size ke baare me.** 10 digits wale 2 · 10^5 scores ki league lagbhag 2.2 MB hoti, jo hamare tests ki allowed size se upar hai. To sabse lambe tests chhote scores use karte hain (1 se 20, ya 1 se 1000), jin tests me koi score repeat nahi hota wo scores 1 se `n` use karte hain aur 1.3 · 10^5 rounds par rukte hain, aur 10^9 ke paas wale scores ke tests 8 · 10^4 rounds par rukte hain. Ye phir bhi `2^31 - 1` se kaafi upar ke totals deta hai, aur itni lambi windows ki brute force reng jaaye.

**Brute force ke saamne test karo.** Stress test window ko jaldi bharose layak banata hai: `n` 10 tak wali random leagues, 1 se 5 tak ke scores taaki repeats aam hon, kabhi kabhi 100 jaisa 1 bada score taaki "sabse lamba" aur "sabse bada" alag hon, aur judge ki tarah brute force. Ye missing subtraction turant pakadta hai, kyunki lagbhag har random league ek round girati hai. "Sabse lamba block" wali uljhan ye tab pakadta hai jaise hi ek bada score chhote block me baithe. `int` total ye nahi pakdega, jiske liye jaan boojh kar `10^9` ke paas ke scores chahiye; Sample 3 aur bade hidden tests yahi karte hain.

**Overflow kaisa dikhta hai.** Sample 3 par `int s` aur `int best` wala Java hal `1999999999` print karta hai. Window `999999999 1000000000 999999998` ka total `2999999997` hai, jo `int` me `-1294967299` ban jaata hai, to wo pehle wale `1999999999` ko kabhi nahi harata. Program ek yakeen layak number print karta hai aur galat hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: scores padho, hash set aur running total ke saath window chalao, `best` print karo. Python version `set` aur wahi loop use karta hai; uske integers kabhi overflow nahi hote. C version me hash set nahi hai, to wo pehle har score ko alag scores ki sorted list me uski position se badalta hai aur "kya ye score window me hai?" ke flags ka seedha array rakhta hai. JavaScript ek `Set` use karta hai, aur uske numbers lagbhag `9 · 10^15` tak har poora number theek rakhte hain, to lagbhag `2 · 10^14` ke totals safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum rounds ko window me aate, score repeat hone par rounds ko jaate, aur best total ko badhte dekhte hain.

[[visual:fresh-streak-dry-run]]

Window ka total 4, 5, 7 jaata hai, phir doosra 1 2 rounds bahar dhakelta hai to 3 par girta hai, 53 tak chadhta hai, doosra 50 3 rounds bahar dhakelta hai to 50 par girta hai, aur 57 par khatam hota hai. Jawab 57 hai.

**Time complexity:** average `O(n)`. `r` `n` baar chalta hai aur `l` zyada se zyada `n` baar, har baar 1 hash set operation ke saath. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` set steps hain, bina repeat wali league par brute force ke lagbhag `8 · 10^9` ke saamne.

**Space complexity:** set ke liye `O(n)`, jisme window ke har score ki zyada se zyada 1 entry hai.

Dilchasp observations:

- **Ek hi window kai sawaalon ka jawab deti hai.** Bina repeat ka sabse lamba block, bina repeat ka sabse bada total, bina repeat wale blocks ki ginti: har ek wahi loop hai, record step par alag line ke saath.
- **Positive scores fixed end ke liye "sabse lamba" aur "best" ko ek kar dete hain.** Isiliye har end par ek window kaafi hai. Alag ends ke beech wo alag hain, isiliye hum totals milate hain.
- **Window state ke 2 tukde uthati hai.** Niyam ke liye set, jawab ke liye total. Dono ko andar aate aur bahar jaate waqt update karna hai.
- **Door ka repeat bhi kai rounds bahar kar sakta hai.** Window sirf left se gira sakti hai, to purani copy se pehle ka sab bhi jaata hai, wo rounds bhi jinhone koi niyam nahi toda.
- **Jawab 2 · 10^5 tak bade scores ka jod hai.** In limits par window ke jod ko lagbhag hamesha 64 bits chahiye.

Humne ise kaise test kiya:

- Brute force ne, har start ke liye naye set ke saath, har chhota test check kiya.
- Chhote alag scores ke lambe block ke baad bade scores ka chhota block wali leagues sabse lambe block se jawab dena pakadti hain.
- Leagues jahan gira hua round bade score ka hai, ghatana bhoolna pakadti hain.
- Sample 3 aur 10^9 ke paas ke scores wali leagues `int` total pakadti hain.
- Bina repeat wali leagues, 1.3 · 10^5 rounds tak, brute force ko lagbhag `8 · 10^9` steps chalwati hain aur sabse bade totals deti hain.
- Har score same wali leagues check karti hain ki jawab ek akela round ho sakta hai.

Aam galtiyan:

- Total ki jagah `r - l + 1` (ya sabse lambi window ka total) record karna.
- Jaane wale round ko set se hatana par uske points na ghatana.
- `while` se pehle `p[r]` ko set me jodna, to wo hamesha khud ko dhoondh leta hai.
- `if` se shrink karna, jo sirf 1 round girata hai jab kai jaane chahiye.
- `s` ya `best` ko 32-bit `int` me rakhna.
- Score se indexed array banana, jise `10^9` entries chahiye hongi.

Is chapter ki related problems: `longest-k-distinct-letters` (count map wali wahi window, sabse lambi window record karti hai), `subarrays-at-most-k-repeats` (niyam "koi value `k` se zyada baar nahi", maximise ki jagah blocks ginna) aur `longest-subarray-sum-equals-nonneg` (set ki jagah total se chalne wali window).

Interview follow-ups:

- **Agar ek score `k` baar tak aa sakta ho to?** Set ki jagah count map rakho aur jab tak `cnt[p[r]] > k` shrink karo. Baaki sab wahi.
- **Agar scores negative ho sakte hon to?** Fixed end ke liye allowed starts ab bhi ek range hain, par uske andar best start wo hai jiska prefix sum sabse chhota ho; un prefix sums ko window ke saath khiskne wale monotonic deque me rakho.
- **Agar ye bhi print karna ho ki best block kahan shuru aur khatam hota hai to?** Jab bhi `best` sudhre, `l` aur `r` store karo. Ties par interviewer ke saath tay karo ki pehla block chahiye ya aakhri.
- **Agar league ek circle ho to?** Window ko do baar likhe scores par chalao aur window ko kabhi `n` rounds se zyada mat badhne do.
- **Agar scores chhote hon, maan lo zyada se zyada 1000?** Hash set ki jagah flags ka seedha array use karo; wo tez hai aur hashing nahi chahiye.

**Revision card:** hash set aur 64-bit total ke saath window `[l, r]`; jab tak `p[r]` set me hai, `p[l]` ko dono se hatao aur `l` badhao; `p[r]` ko dono me jodo; `best = max(best, total)`; `O(n)`; jaal: lambaiyan milana, na ghatana, `int` totals.

**Jab window problem jaani pehchaani lage, to loop rakho aur record line check karo: sawaal tay karta hai ki tum lambaiyan milate ho, gintiyan ya totals.**
