## Samasya

**Ek log me `g` lines `(v, c)` hain: reading `v` `c` baar aayi, kul `N` readings. Theek `k` readings phenko taaki sabse badi rakhi reading minus sabse chhoti rakhi reading jitna ho sake chhota ho, aur wo spread print karo.**

```
Input:
5 3
12 2
3 1
10 3
11 1
40 2

Output:
2
```

Sorted kram me 9 readings hain `3, 10, 10, 10, 11, 12, 12, 40, 40`, aur `9 - 3 = 6` rakhi jaati hain. 10 se 12 tak ke 6 padosi rakhne par spread `12 - 10 = 2` aata hai: Meena 3 aur dono 40 phenkti hai.

## Samasya samjho

Ye timed checkpoint ki problem hai: statement doodh ke dabbon aur ek chhote log ki baat karta hai, aur kisi technique ka naam nahi leta. Pehle kaam ko ekdum saaf karte hain.

- Log readings ek-ek karke nahi likhta. Line `10 3` ka matlab hai **10 ki 3 readings**. To input me `g` lines hain par `N = c[1] + ... + c[g]` readings, aur `N` bahut bada ho sakta hai: `2 · 10^5 · 10^9 = 2 · 10^14` tak.
- Same reading kai lines par, kisi bhi kram me, aa sakti hai. `4 6` aur `4 4` milkar 4 ki 10 readings hain.
- Theek `k` readings phenki jaati hain, to theek `m = N - k` rakhi jaati hain. Kyunki `k ≤ N - 1`, `m ≥ 1`.
- **Spread** rakhi readings ka max minus min hai. Hum ise jitna ho sake chhota chahte hain. Hum sirf spread print karte hain, ye nahi ki kaunsi readings rakhi gayin.

Ye raha Sample 1 ek table me, lines ko reading se sort karne ke baad:

| line (sorted) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| reading `v` | 3 | 10 | 11 | 12 | 40 |
| count `c` | 1 | 3 | 1 | 2 | 2 |
| readings so far | 1 | 4 | 5 | 7 | 9 |

Hum `m = 9 - 3 = 6` rakhte hain. Line 1 (reading 10) se line 3 (reading 12) tak `3 + 1 + 2 = 6` readings hain, aur spread `12 - 10 = 2` hai.

> **Note:** Counts problem ko "`n` numbers me se `m` rakho" se badal kar "`N` numbers me se `m` rakho, jahan `N` `2 · 10^14` ho sakta hai" bana dete hain. Tum readings likh kar nahi rakh sakte. Har step lines aur unke counts par chalna chahiye.

Solution ki shakal, use jaanne se pehle:

```
read g, k and the lines -> sort the lines by reading -> find the best block of m kept readings -> print its spread
```

**Ek tasveer jo madad karti hai.** Ek number line banao aur har reading ke upar `c` dabbon ka ek dher. `m` readings rakhne ka matlab hai `m` dabbe chunna, aur spread sabse baayen aur sabse daayen chune dher ke beech ki doori hai. Chune hue range ke andar chhoda gaya koi bhi gap sirf chaudai barbaad karta hai, to chune dabbe baayen se daayen dheron ka ek hissa bharte hain, shayad aakhri dher ka sirf kuch hissa use karke. Us hisse ko daayen sarkaane par uska baayan kinara ek dher se agle dher par koodta hai, aur daayan kinara peeche-peeche aata hai, kabhi peeche nahi hatta.

### Questions about the input

- Kitni lines? **1 se `2 · 10^5` tak.**
- Reading kitni badi? **`-10^9` se `10^9` tak.** Ye negative ya 0 ho sakti hai.
- Count kitna bada? **1 se `10^9` tak.** Count kabhi 0 nahi hota.
- `k` kitna bada? **0 se `N - 1` tak.** Ye `2^31 - 1` se bahut upar ho sakta hai, to ise 64 bits chahiye, aur `N` aur counts ke har running total ko bhi.
- Kya lines sorted hain? **Nahi.** Aur barabar readings alag lines par ho sakti hain.

### Questions about the output

- Kya print hota hai? **1 integer, sabse chhota spread.**
- Kya ye 0 ho sakta hai? **Haan:** jab bhi same value ki `m` readings hon, jaise jab sirf 1 reading rakhi jaaye.
- Kitna bada? Zyada se zyada `10^9 - (-10^9) = 2 · 10^9`. Ye `int` me (`2,147,483,647` tak) aa jaata hai, par bas. Asli me 64 bits counts ko chahiye.

## Hal tak pahuncho

Ye chapter hashing, sorting, binary search aur greedy ka revision hai. Statement ke clues padhte hain.

- **"sabse badi rakhi reading minus sabse chhoti"** → spread sirf 2 extremes par nirbhar hai. Max minus min wali problems lagbhag hamesha **sorting** ke baad aasaan hoti hain: tab ek block ke extremes uska pehla aur aakhri element hain.
- **"theek `k` phenko"**, **"jitna ho sake chhota"** → hum chunte hain ki kaunsi `N - k` rakhni hain. Sorting ke baad hum dikhayenge ki rakhi readings **padosiyon ka ek block** hain, ek window.
- **"reading `v` `c` baar aayi"**, **"`N` `2 · 10^14` tak"** → window readings me naapi jaati hai, lines me nahi. Counts ke running totals, ek **prefix sum**, batate hain ki lines ki kisi bhi range me kitni readings hain.
- **"pehli line jahan window me kaafi ho"** → badhte prefix sum par ek "first true" sawaal: ek **binary search**, ya, kyunki jawab sirf aage badhta hai, **2 pointers**.

Chalo kuch examples par ye ideas haath se check karte hain.

**Example 1:** Sample 1, lines `12 2`, `3 1`, `10 3`, `11 1`, `40 2`, `k = 3` → `2`.

**Kyun ye example?** Best block beech me hai: ye dono siron se readings phenkta hai (1 baayen se, 2 daayen se). Lines unsorted hain, aur 10 ka count 3 hai, to lines ko akeli readings maanne se alag jawab aata hai.

**Example 2:** Sample 2, lines `-5 2`, `7 1`, `0 4`, `k = 0` → `12`.

**Kyun ye example?** Kuch nahi phenka jaata, to jawab seedha max minus min hai. Negative reading check karti hai ki `7 - (-5) = 12` antar ki tarah nikalta hai, 0 se doori ki tarah nahi.

**Example 3:** Sample 3, lines `4 6`, `1 1`, `4 4`, `9 1`, `k = 2` → `0`.

**Kyun ye example?** Reading 4 2 lines par hai, kul 10 readings, theek `m`. Sort karne ke baad 4 ki 2 lines saath khadi hoti hain, aur 10 readings ke block ka spread 0 hai. Jo solution sirf akeli lines dekhta hai use 10 readings wali koi line nahi milti.

**Example 4:** lines `3 1`, `4 1`, `9 1`, `18 1`, `19 1`, `k = 2` → `6`.

**Kyun ye example?** Ye ek natural greedy (neeche) ke liye jaal hai. Best hai `3, 4, 9` rakhna, daayen ki dono readings phenk kar.

Chalo Example 1 haath se hal karte hain, sabse chhoti reading se shuru karke. Sorted: `3 (1), 10 (3), 11 (1), 12 (2), 40 (2)`, aur hum `m = 6` rakhte hain.

- 3 se shuru. Readings kram se lo: 3 (ab tak 1), 10, 10, 10 (4), 11 (5), 12 (6). 12 tak pahunchte hi 6 readings ho jaati hain. Spread `12 - 3 = 9`.
- 10 se shuru. 10, 10, 10 (3), 11 (4), 12, 12 (6) lo. 12 par 6 tak pahunchte hain. Spread `12 - 10 = 2`.
- 11 se shuru. 11 (1), 12, 12 (3), 40, 40 (5) lo. 11 se aage sirf 5 readings bachi hain. Yahan se 6 ka koi block shuru nahi hota, aur baad me bhi nahi ho sakta.

Best 2 hai. Haath wale run se observations:

- **Humne hamesha sorted kram me ek doosre ke paas wali readings hi li.** Kya ye hamesha kaafi hai? Haan. Maan lo ek choice readings `x ≤ y ≤ z` rakhti hai, `x` sabse chhoti rakhi aur `z` sabse badi rakhi, par ek reading `w` phenkti hai jahan `x < w < z`. Badlo: `w` rakho, `x` phenko (ya kisi sire wali rakhi reading). Ginti `m` hi rehti hai, naya max ab bhi zyada se zyada `z` aur naya min kam se kam `x` hai, to spread nahi badhta. Ise dohraate raho, to koi best choice sorted padosiyon ka block hai. **To jawab `m` padosiyon ke saare blocks par sabse chhota spread hai.**
- **Fix start ke liye poori start line lo.** Agar block reading `v[i]` se shuru hota hai, to uski saari `c[i]` copies lene ki koi keemat nahi (sab `v[i]` ke barabar hain) aur isse block jitna jaldi ho sake khatam ho sakta hai.
- **Start daayen jaaye to block ka ant bhi sirf daayen jaata hai.** 3 se block 12 par khatam hua; 10 se bhi 12 par; baad wale start ke liye ye kabhi pehle khatam nahi hota, kyunki baad wale start ke peeche kam readings hain.
- **Jaise hi kisi start ke daayen `m` se kam readings hon, baad ke saare starts ke saath bhi aisa hi hai.** Hum wahan ruk sakte hain.

**Pehle ek galat mod.** Ek natural greedy: siron se ek-ek reading phenko, hamesha us sire se jiski extreme reading apne padosi se zyada door hai, kyunki wo sira zyada "bahar nikla" hai. Example 4 par: baayan gap `4 - 3 = 1` aur daayan gap `19 - 18 = 1`, barabar, to ye 3 phenkta hai. Ab baayan gap `9 - 4 = 5` aur daayan 1, to ye 4 phenkta hai. Ye `9, 18, 19` rakhta hai, spread 10. **Par ye galat jawab deta hai!** Jawab 6 hai, `3, 4, 9` rakh kar. Ek baar me 1 gap dekhne se ye nahi dikhta ki daayen ke 2 chhote kadam (`19 → 18 → 9`) baayen ke 2 chhote kadamon se zyada hataate hain. **Seekh: jab choice ki shakal seedhi ho (yahan, ek window), to local niyam se andaaza lagaane ki jagah har window try karo.**

**"Lines hi readings hain" kya print karta hai.** Ek jaldi wala version log ko 5 readings `12, 3, 10, 11, 40` padhta hai, unme se `k = 3` phenkta hai, aur sort karke best 2 padosi rakhta hai: `10, 11`, spread 1. **Par ye galat jawab deta hai!** Jawab 2 hai. "10 aur 11" rakhne ka matlab 4 readings rakhna hai, 6 nahi: 10 ki 3 copies aur 11 ki 1 copy. Counts data ka hissa hain, koi comment nahi. **Seekh: method chunne se pehle 1 sentence me bolo ki input ki 1 unit kya hai. Yahan wo 1 reading hai, 1 line nahi.**

**Doosra galat mod.** "Log bas ek list likhne ka chhota tareeka hai, to use phaila do." Sample 1 ke liye wo 9 readings hain, aasaan. Par counts `10^9` tak jaate hain, aur `N` `2 · 10^14` tak. `2 · 10^14` numbers likhne ke liye kisi bhi computer se zyada memory chahiye. **Seekh: jab input compressed ho, use compressed rakho. Lines aur counts par kaam karo, aur lines ki range me readings ginne ke liye prefix sums use karo.**

### Brute force

Seedha tareeka haath wale run ke peeche chalta hai: lines sort karo, phir har start line se aage chalo jab tak block me `m` readings na hon, aur block ko dekho.

```
sort lines by reading
best = infinity
for i = 0 .. g - 1:
    got = 0, j = i
    while j < g and got < m:
        got += c[j], j += 1
    if got < m: continue
    lo = min of v[i .. j - 1], hi = max of v[i .. j - 1]
    best = min(best, hi - lo)
print best
```

Ye upar ke observations se sahi hai: padosiyon ka har block jo poori line se shuru hota hai try hota hai, aur har block ka spread naapa jaata hai. Ye har block me max aur min ke liye scan bhi karta hai, jaisa pehla version aksar karta hai, jabki sorting ke baad wo bas `v[i]` aur `v[j - 1]` hain. 64-bit `got` ke saath isme koi overflow nahi.

Ye kitna slow hai? Har start ke liye ye lagbhag ant tak chal sakta hai. Jab kam readings phenki jaayein (`k` chhota, to `m` `N` ke kareeb), har start ant tak chalta hai aur phir block dobara scan karta hai: lagbhag `g^2` steps, `g = 2 · 10^5` ke liye `4 · 10^10`. Hamara C++ version aise tests par 1 second ki limit ke saamne 10 seconds se zyada leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? 2 tarah ki. Har block ki readings shuru se dobara gini jaati hain, jabki padosi blocks lagbhag sab kuch share karte hain. Aur har block ka ant uske start se dhoondha jaata hai, jabki wo pichhle block ke ant par ya uske baad hi ho sakta hai.

### Optimal

Dono barbaadiyan theek karo.

**Step 1: sort karo aur prefix counts banao.** Lines ko reading se sort karo. `pre[0] = 0` aur `pre[t + 1] = pre[t] + c[t]` lo. Tab lines `i..j` me `pre[j + 1] - pre[i]` readings hain, O(1) me.

**Step 2: har start `i` ke liye ant `j` dhoondho.** Ant **pehli** line `j ≥ i` hai jahan `pre[j + 1] - pre[i] ≥ m`. Us block ka spread `v[j] - v[i]` hai.

**Step 3: `j` ko sirf aage badhao.** Jaise `i` badhta hai, `pre[i]` badhta hai, to pehla achha `j` ya to wahin rehta hai ya daayen jaata hai. Pichhle start ka `j` rakho aur jab tak block chhota hai use aage dhakelo. Saare starts par `j` zyada se zyada `g` baar hilta hai. Agar `j` aakhri line se aage nikal jaaye, ruk jao: koi baad wala start kaam nahi kar sakta.

Chalo Example 1 ko `pre = 0, 1, 4, 5, 7, 9` aur `m = 6` ke saath chalaate hain:

| i | v[i] | j moves to | readings in lines i..j | spread | best |
|---|---|---|---|---|---|
| 0 | 3 | 3 | 7 - 0 = 7 | 12 - 3 = 9 | 9 |
| 1 | 10 | 3 (stays) | 7 - 1 = 6 | 12 - 10 = 2 | 2 |
| 2 | 11 | past the end | 9 - 4 = 5 < 6 | stop | 2 |

Jawab 2 hai. Dhyaan do ki `i = 0` se block me 7 readings hain, zaroorat se 1 zyada. Ye theek hai: jo block line `i` ki poori readings se shuru ho aur line `j` ke andar kahin khatam ho, uska spread wahi `v[j] - v[i]` hai, aur hum line `j` ka sirf kuch hissa rakh sakte hain.

Example 3, sorted `1 (1), 4 (6), 4 (4), 9 (1)`, `pre = 0, 1, 7, 11, 12`, `m = 10`. `i = 0` se: block ko `pre[j + 1] ≥ 10` tak pahunchna hai, to `j = 2` (reading 4), spread `4 - 1 = 3`. `i = 1` se: `pre[j + 1] - 1 ≥ 10` deta hai `j = 2`, spread `4 - 4 = 0`. `i = 2` se: `12 - 7 = 5 < 10`, ruko. Jawab 0 hai. 4 ki 2 lines saath gini gayin kyunki sorting ne unhe agal-bagal rakh diya; barabar readings ki koi hashing ya merging nahi chahiye thi.

**Wahi step binary search ke saath.** `j` ko hilaane ki jagah hum use search kar sakte hain. `pre[j + 1] - pre[i] ≥ m` chhote `j` ke liye false hai aur kisi point se true, kyunki `pre` sirf badhta hai. To ant ek "first true" hai, aur closed template use dhoondh leta hai:

```
lo = i, hi = g - 1, j = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if pre[mid + 1] - pre[i] >= m: j = mid, hi = mid - 1
    else: lo = mid + 1
```

Agar `j` `-1` hi rahe, to `i` se koi block shuru nahi hota. Isme har start par O(log g), kul O(g log g) lagta hai, sort jitna hi. Hamara C solution yahi use karta hai. 2-pointer version chhota hai aur sort ke baad koi extra kaam nahi karta.

**C++.**

```cpp
sort(groups.begin(), groups.end());
for (int t = 0; t < g; t++) {
    v[t] = groups[t].first;
    pre[t + 1] = pre[t] + groups[t].second;
}
long long m = pre[g] - k, best = LLONG_MAX;
int j = 0;
for (int i = 0; i < g; i++) {
    if (j < i) j = i;
    while (j < g && pre[j + 1] - pre[i] < m) j++;
    if (j == g) break;
    best = min(best, v[j] - v[i]);
}
```

`groups` ek `vector<pair<long long, long long>>` hai, to `sort` pehle reading se kram banata hai. `pre`, `m`, `k` aur `best` sab `long long` hain: `pre[g]` `2 · 10^14` ho sakta hai. Line `if (j < i) j = i;` tab maayne rakhti hai jab pichhla block ek akeli line tha jisme khud `m` readings thi.

**Java.**

```java
Arrays.sort(groups, (a, b) -> Long.compare(a[0], b[0]));
for (int t = 0; t < g; t++) {
    v[t] = groups[t][0];
    pre[t + 1] = pre[t] + groups[t][1];
}
long m = pre[g] - k, best = Long.MAX_VALUE;
int j = 0;
for (int i = 0; i < g; i++) {
    if (j < i) j = i;
    while (j < g && pre[j + 1] - pre[i] < m) j++;
    if (j == g) break;
    best = Math.min(best, v[j] - v[i]);
}
```

Comparator `Long.compare` use karta hai, `a[0] - b[0]` nahi: yahan 2 `long` readings ka ghatana overflow nahi ho sakta, par ye aadat `int` comparators ke classic bug se bachaati hai, jahan `a - b` overflow hota hai aur sort ka kram toot jaata hai.

**Ye sahi kyun hai?** Badalne wale argument se, koi best choice sorted padosiyon ka block rakhti hai. Uski pehli reading `v[i]` ho, jahan `i` us reading wali pehli sorted line hai. `v[i]` ki har copy block me lene ki koi keemat nahi, kyunki sab pehli reading ke barabar hain, aur isse block sirf jaldi `m` readings tak pahunch sakta hai. To reading `v[i]` se shuru hone wala best block us pehli line `j` par khatam hota hai jahan lines `i..j` me kam se kam `m` readings hon, aur uska spread `v[j] - v[i]` hai. Yahi wo `j` hai jo 2 pointers (ya binary search) dhoondhte hain. Hum ye har start ke liye karte hain aur sabse chhota spread lete hain, to best block chhoot nahi sakta.

**Complexity boxes.** Brute force O(g^2) hai. Sorting me O(g log g) lagta hai, aur comparison model me readings ka kram banana taala nahi ja sakta. 2 pointers O(g) jodte hain. To kul O(g log g).

## Code likho

Ek baar "sort, prefix counts, window" saaf ho to code chhota hai. Pehle sanity checks:

- Kya lines reading se sort hui hain, counts unke saath chalte hue?
- Kya `pre` `g + 1` size ka hai `pre[0] = 0` ke saath, taaki `pre[j + 1] - pre[i]` lines `i..j` gine?
- Kya `pre`, `N`, `k` aur `m` 64-bit hain?
- Kya `j` peeche reh jaane par `i` se shuru hota hai?
- Kya loop `j` ke ant se aage nikalne par rukta hai, aur kya `best` kam se kam ek baar set hota hai? (Hota hai: `i = 0` se saari `N ≥ m` readings milti hain.)
- Kya `k = 0` max minus min deta hai, aur `k = N - 1` 0 deta hai?

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` lines hain, lagbhag 800 KB. C++ `ios::sync_with_stdio(false)` ke saath `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah chhoti `In` class. `2 · 10^5` pairs sort karne me kuch milliseconds lagte hain.

**`int` counts kaise dikhte hain.** Us test me jisme `10^9` readings ki 3 lines hain aur `k = 1500000000`, asli `N` `3 · 10^9` hai. Jo Java solution `pre` ko `int` me rakhta hai use `pre[3] = -1294967296` milta hai, to `m` aur har comparison galat hai, aur wo bekaar jawab print karta hai. Spread khud, zyada se zyada `2 · 10^9`, `int` me aa jaata; counts nahi aate.

**2-pointer loop kahan galat ho sakta hai.** Test `j < g && pre[j + 1] - pre[i] < m` ko pehle `j < g` check karna chahiye. Jab `j == g`, `pre[j + 1]` `pre[g + 1]` hai, array ke ant se 1 aage: C++ me wo aisi memory padhta hai jo uski nahi, aur Java me exception aata hai. `&&` pehle false hisse par ruk jaata hai, to bound check pehle likhna kaafi hai. Loop ke baad ka `break` phir "yahan se koi block nahi" sambhaal leta hai.

**Brute force se test karo.** Ek chhota script jo 8 tak lines, chhoti readings aur counts wale random logs banaye, dono programs chalaaye aur pehle antar par ruke, greedy end-trimming bug aur "lines hi readings hain" bug kuch hi koshishon me pakad leta hai. Ye `int` counts nahi pakdega, kyunki chhote inputs ka `N` chhota hota hai; uske liye `10^9` ke kareeb counts wala test chahiye, isliye hidden tests me aise kuch hain.

[[code-tabs]]

Python, C++, Java aur JavaScript versions sab lines sort karte hain, `pre` banate hain aur `j` aage badhate hain. C version iski jagah har start ke liye closed binary search use karta hai, same result ke saath. JavaScript counts ko numbers me rakhta hai: `2 · 10^14` `2^53` se bahut neeche hai, to har total exact hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum dekhenge pehle start se window badhti hai, phir har start ka spread.

[[visual:trim-window-dry-run]]

3 se window 12 tak badhti hai (spread 9), 10 se wo pehle hi 12 tak pahunchti hai (spread 2), aur 11 se sirf 5 readings bachti hain, to search ruk jaati hai. Jawab 2 hai.

**Time complexity:** sort ke liye O(g log g), plus `pre` banane aur 2 pointers hilaane ke liye O(g). `g = 2 · 10^5` ke liye ye kuch million steps hain, jab kam readings phenki jaayein to brute force ke lagbhag `4 · 10^10` ke muqable.

**Space complexity:** sorted lines aur `pre` ke liye O(g). Ye kabhi `N` par nirbhar nahi, jo `2 · 10^14` ho sakta hai.

Dilchasp observations:

- **Max minus min ka matlab "pehle sort karo".** Sort ke baad kisi bhi block ke extremes uske sire hain, aur best choice hamesha ek block hai.
- **Badalne wala argument window saabit karta hai.** Sire ki reading ko chhodi hui beech wali reading se badalna spread ko kabhi bura nahi karta.
- **Compressed input compressed hi rehta hai.** Counts par prefix sums block ko readings me naapte hain, readings kabhi likhe bina.
- **Ant sirf aage badhta hai.** Ye 2 pointers ki shart hai, aur isi wajah se "first true" binary search bhi chalta hai.
- **Local greedy niyam fail hote hain.** Sabse zyada bahar nikle sire ko kaatna 1 step aage dekhta hai; har window try karna sab dekhta hai.

Humne kaise test kiya:

- Brute force ne, har block chal kar aur dobara scan karke, har chhota test check kiya.
- Unsorted lines aur alag lines par dohraayi readings sort aur ginti check karti hain.
- `k = 0`, `k = N - 1` aur beech me best block wale tests range ke sire check karte hain.
- `10^9` ke kareeb counts aur `3 · 10^9` aur usse aage tak ka `N` `int` counts pakadte hain.
- Chhote random logs greedy end trimming pakadte hain.
- Chhote (ya 0) `k` ke saath `2 · 10^5` lines O(g^2) walk pakadti hain.

Aam galtiyan:

- Har line ko 1 reading maanna.
- Counts ko readings ki list me phailaana.
- Local greedy niyam se sire kaatna.
- Counts ya `k` ko `int` me rakhna.
- `if (j < i) j = i` bhoolna, taaki jis start ki apni line me `m` readings hon wo purane ant se naapa jaaye.
- Sort na karna, ya readings ko unke counts ke bina sort karna.

Is chapter ki related problems: `crate-pairs-divisible-loads` (har jodi try karne ki jagah ginti), `kth-free-locker` (sort, phir running count par "first true" search) aur `oven-batches-with-cooldown` (ek aur problem jahan jawab counts se aata hai, simulation se nahi).

Interview follow-ups:

- **Agar Meena zyada se zyada `k` readings phenk sake to?** Zyada phenkna spread kabhi nahi badhata, to jawab theek `k` wala hi hai.
- **Agar use din ke kram (log ke kram) ke siron se hi readings phenkni hon, value se nahi?** Tab rakhi readings samay me ek window hain, value me nahi, aur sliding window ke spread ke liye monotonic deque chahiye.
- **Agar alag `k` ke saath bahut se sawaal hon to?** Har sawaal alag `m` ke saath wahi 2-pointer pass hai: 1 sort ke baad har sawaal par O(g).
- **Agar spread zyada se zyada `D` hona chahiye, aur tumhe sabse kam phenki readings chahiye?** Sort karo, phir har start ke liye sabse bada ant jahan `v[j] - v[i] ≤ D` (phir 2 pointers), aur sabse zyada readings wala block rakho.
- **Agar nayi lines ek-ek karke aayein, aur har ek ke baad dobara jawab dena ho?** Har nayi line ko sorted list me daalo aur 2-pointer pass dobara chalao: har jawab par O(g). Tez updates ke liye counts wala balanced tree chahiye, jo course me aage aata hai.

**Revision card:** lines ko reading se sort karo; counts par `pre` (64-bit); `m = N - k`; har start `i` ke liye ant `j` pehli line hai jahan `pre[j + 1] - pre[i] ≥ m`; `j` sirf aage badhta hai; jawab `min v[j] - v[i]`.

**Jab jawab is par nirbhar ho ki jo rakha uska sabse bada minus sabse chhota kya hai, pehle sort karo: best choice padosiyon ka ek block hai, aur sirf uske 2 sire maayne rakhte hain.**
