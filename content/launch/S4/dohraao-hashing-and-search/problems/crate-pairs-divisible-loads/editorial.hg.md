## Samasya

**`n` crates ke load aur ek block size `k` diye hain. Crates ko theek 2 crates wale pallets par rakho, har crate zyada se zyada ek baar, taaki har pallet ka kul load `k` ka multiple ho. Pallets ki sabse badi ginti print karo.**

```
Input:
7 4
13 7 8 5 20 6 10

Output:
3
```

Loads ke 4 se remainders `1 3 0 1 0 2 2` hain. Crates 8 aur 20 (`8 + 20 = 28 = 7 · 4`) ek pallet banaati hain, 6 aur 10 (`16`) ek pallet, aur 13 aur 7 (`20`) ek pallet. Crate 5 bach jaati hai: uska akela sambhav partner, 7, pehle hi use ho chuka hai. 3 pallets.

## Samasya samjho

Ye timed checkpoint ki problem hai: statement crates aur crane ki kahaani sunata hai, aur tool tumhe khud dhoondhna hai. Pehle niyam pakke karte hain.

- Ek pallet me **theek 2 crates**. Kabhi 1 nahi, kabhi 3 nahi.
- Pallet tab accept hota hai jab uske 2 loads ka **jod** `k` ka multiple ho, yaani jod ko `k` se bhaag dene par remainder 0 aaye.
- Har crate **zyada se zyada 1** pallet par jaati hai. Kuch crates peeche reh sakti hain.
- Humein **pallets ki sabse badi ginti** chahiye, un jodiyon ki ginti nahi jo chal sakti hain. Ye bahut alag hain: Sample 1 me crate 7 13 aur 5 dono ke saath fit hoti hai, to 2 alag jodiyan "chalti" hain, par 7 sirf 1 pallet par ja sakti hai.

Ye raha Sample 1 remainders ke saath:

| crate | 13 | 7 | 8 | 5 | 20 | 6 | 10 |
|---|---|---|---|---|---|---|---|
| load % 4 | 1 | 3 | 0 | 1 | 0 | 2 | 2 |

**Remainders kyun?** Jod `a + b` theek tab `k` ka multiple hai jab `(a % k + b % k)` 0 ya `k` ho. Kisi load me `k` ka multiple jodne se kabhi nahi badalta ki wo fit hoti hai ya nahi: 13 bilkul 1 jaisa bartaav karta hai, aur 20 bilkul 0 jaisa. To is problem ke liye crate bas apna remainder hai.

> **Note:** "Un jodiyon ko gino jinka jod `k` se divisible hai" aur "jitne ho sake utne pallets banao" 2 alag sawaal hain. Pehla har chalne wali jodi ginta hai; doosra kisi crate ko dobara use nahi kar sakta. Pichhli problem ka formula uthaane se pehle padho ki kaunsa poochha gaya hai.

Solution ki shakal, use jaanne se pehle:

```
read n, k and the loads -> group the crates by remainder -> pair the groups up -> print 1 number
```

### Questions about the input

- Kitni crates? **1 se `2 · 10^5` tak.**
- `k` kitna bada? **1 se `10^9` tak.** To remainder se indexed, `k` size ka array memory me shayad na aaye.
- Load kitna bada? **1 se `10^9` tak.** 2 loads ka jod `2 · 10^9` tak ja sakta hai, sabse bade `int`, `2,147,483,647`, se thoda neeche. Ye ab bhi fit hota hai, par zyada jagah nahi bachti. Humein jod ki zaroorat hi nahi padegi.
- Kya `k = 1` ho sakta hai? **Haan.** Tab har jod 1 ka multiple hai, aur jawab `n / 2` neeche round kiya hua hai.
- Kya loads dohra sakte hain? **Haan.** Barabar loads alag crates hain.

### Questions about the output

- Kya print hota hai? **1 integer, pallets ki sabse badi ginti.**
- Kya ye 0 ho sakti hai? **Haan,** jaise 1 crate ke saath, ya jab koi 2 remainders fit na hon.
- Kitni badi? **Zyada se zyada `n / 2 = 10^5`.** Ye `int` me aa jaati hai, par hum phir bhi 64-bit variable me rakhte hain; iski koi keemat nahi.

## Hal tak pahuncho

Ye chapter hashing, sorting, binary search aur greedy ka revision hai, aur statement nahi batata ki kaunsa. Clues padhte hain.

- **"`k` ka multiple"** → sirf `k` se remainders maayne rakhte hain. Statement me "`k` se divisible" ka matlab lagbhag hamesha hai: har number ko uske remainder se badlo.
- **"uski 2 crates ka kul"** → remainders par ek jodi ki shart: `r` aur `(k - r) % k` saath fit hote hain. Ye **complement** idea hai: remainder `r` ke liye uska partner remainder fix hai.
- **"`k` `10^9` tak"** aur sirf `2 · 10^5` crates → zyada se zyada `2 · 10^5` alag remainders, to hum unhe `k` size ke array me nahi, ek **hash map** me ginte hain.
- **"pallets ki sabse badi ginti"**, **"har crate zyada se zyada ek baar"** → ek maximum matching, jo mushkil lagta hai. Par hum dekhenge ki remainder groups problem ko chhote, alag-alag tukdon me baant dete hain, aur har tukde ka best jawab saaf hai.

Pehle kuch examples haath se karte hain.

**Example 1:** Sample 1, `k = 4`, loads `13 7 8 5 20 6 10` → `3`.

**Kyun ye example?** Isme 3 tarah ke saare groups hain: remainder 0 (apne andar judta hai), remainder 2 = `k / 2` (wo bhi apne andar judta hai), aur groups 1 aur 3 ki jodi, jahan group 1 me 2 crates hain aur group 3 me sirf 1. Ek crate ko peeche rehna hi padega.

**Example 2:** Sample 2, `k = 5`, loads `5 10 15 3 2 7` → `2`.

**Kyun ye example?** `k` odd hai, to koi `k / 2` group nahi. Group 0 me 3 crates hain, odd ginti: sirf 1 pallet, na 3 / 2 upar round kiya hua, na 3.

**Example 3:** Sample 3, `k = 10`, loads `4 6 6 4 5 5 5` → `3`.

**Kyun ye example?** Group 5 = `k / 2` me 3 crates hain. Iski crates aapas me judti hain, to ye `3 / 2 = 1` pallet deta hai. Jo solution ise 2 groups "5 aur 5" ki tarah maane wo kahega `min(3, 3) = 3`.

**Example 4:** `k = 7`, loads `3 3 3 3` → `0`.

**Kyun ye example?** Har crate ka remainder 3 hai, aur 3 ko 4 chahiye. Group bada hai, par apne andar nahi jud sakta, kyunki `3 + 3 = 6` 7 ka multiple nahi. Sirf 0 aur `k / 2` apne aap se judte hain.

Chalo Example 1 haath se hal karte hain, pehli crate se, jaise Suresh shed par karta.

- Crate 13 (remainder 1). Kaun fit hota hai? Partner ko remainder 3 chahiye. Aisi pehli crate 7 hai. Pallet `{13, 7}`.
- Crate 8 (remainder 0). Partner ko remainder 0 chahiye. Agli aisi crate 20 hai. Pallet `{8, 20}`.
- Crate 5 (remainder 1). Partner ko remainder 3 chahiye, aur 7 le li gayi. Koi pallet nahi.
- Crate 6 (remainder 2). Partner ko remainder 2 chahiye. Agli 10 hai. Pallet `{6, 10}`.

3 pallets. Haath wale run se observations:

- **Remainder `r` ki crate theek remainder `(k - r) % k` ki crates se fit hoti hai.** Aur kisi se nahi. To crates remainder se groups me bant jaati hain, aur ek group sirf apne 1 partner group se len-den karta hai.
- **Groups 3 tarah ke hote hain.** Ek group `r` jiska alag partner group `k - r` hai (yahan 1 aur 3). Group 0, jiska partner wo khud hai. Aur, jab `k` even ho, group `k / 2`, jiska partner bhi wo khud hai.
- **Groups ki ek jodi ke andar koi bhi crate kisi bhi crate se fit hoti hai.** Remainder 1 ki saari crates remainder 3 ki saari crates se fit hoti hain. To akeli seema ye hai ki har taraf kitni hain: `min(cnt[1], cnt[3])`.
- **Self group ke andar koi bhi 2 crates fit hoti hain.** To `c` crates `c / 2` pallets deti hain, neeche round karke.

**Recap.** Sawaal "sabse badi matching" mushkil laga, par haath wala run dikhata hai ki crates bilkul uljhi hui nahi hain: wo alag groups me bant jaati hain, aur har group me best seedhi ginti hai.

**Ye sabse bada kyun hai?** Pallets ka koi bhi valid set lo. Jo pallet group 1 ki crate use karta hai uski doosri crate group 3 ki honi chahiye. To groups 1 aur 3 ke beech ke pallets zyada se zyada `cnt[1]` aur zyada se zyada `cnt[3]` hain: zyada se zyada `min(cnt[1], cnt[3])`. Group 0 ke andar ka pallet group 0 ki 2 crates use karta hai, to aise zyada se zyada `cnt[0] / 2` hain. Ye seemaayein alag crates ke baare me hain, isliye jud jaati hain: pallets ka koi set isse aage nahi jaata

```
cnt[0] / 2  +  cnt[k / 2] / 2 (k even)  +  sum over r < k - r of min(cnt[r], cnt[k - r])
```

Aur hum har seema ek saath chhoo sakte hain, kyunki group jodi ke andar har crate har crate se fit hoti hai. To ye jod theek jawab hai.

**Pehle ek galat mod.** Remainder `r` ka partner "`k - r` hai", to haath likhta hai `s = k - r`. `k = 4` ke saath `r = 1, 2, 3` ke liye ye 3, 2, 1 deta hai, sab sahi. `r = 0` ke liye ye `s = 4` deta hai, aur kisi crate ka remainder 4 nahi hota, to crates 8 aur 20 kabhi nahi judti. Example 1 par ye 2 print karta hai. **Par ye galat jawab deta hai!** Jawab 3 hai. Remainder hamesha `k` se chhota hota hai, to 0 ka partner 0 hai. **Seekh: partner ko `(k - r) % k` likho, aur aisa case test karo jisme loads `k` ke multiples hon.**

**Doosra galat mod.** Partner fix hone ke baad loop banta hai "har remainder `r` ke liye `min(cnt[r], cnt[partner])` jodo". Example 1 par ye `r = 1` par `min(2, 1) = 1` jodta hai aur `r = 3` par dobara `min(1, 2) = 1`, aur `r = 2` par `min(2, 2) = 2`. **Par ye galat jawab deta hai!** Groups 1 aur 3 do baar gine gaye, har taraf se ek baar, aur group 2 ko "khud" ke saath aise joda gaya jaise wo 2 groups ho, 2 crates se 2 pallets. **Seekh: groups ki har jodi ek baar dekho (sirf `r < k - r`), aur self groups 0 aur `k / 2` ko `cnt / 2` se sambhalo.**

### Brute force

Seedha tareeka haath wale run ke peeche chalta hai: crates ko kram se dekho, aur har bina jodi wali crate pehli baad wali bina jodi crate le jo fit ho.

```
used = all false
pallets = 0
for i = 1 .. n:
    if used[i]: continue
    for j = i + 1 .. n:
        if not used[j] and (w[i] + w[j]) % k == 0:
            used[i] = used[j] = true
            pallets += 1
            break
print pallets
```

Kya aisa greedy sach me sahi hai? Yahan hai, upar wale kaaran se: ek crate partner group ki crates ke liye sirf apne group ki crates se muqabla karti hai, aur group ki har crate partner group ki har crate se fit hoti hai. "Pehla partner" lena kabhi behtar choice ko nahi rokta, kyunki saare partners barabar achhe hain. Greedy tabhi rukta hai jab har group jodi ki ek taraf khatam ho jaaye, to ye `min(cnt[r], cnt[k - r])` aur `cnt / 2` tak pahunchta hai. (Humne ise hazaaron chhote inputs par saari matchings ki poori search se bhi check kiya.) C++ aur Java me jod `w[i] + w[j]` `2 · 10^9` tak ja sakta hai, jo `int` me ab bhi fit hota hai, par bas; code phir bhi loads 64 bits me rakhta hai, ek safe aadat.

**Example 3 par greedy dekho.** Loads `4 6 6 4 5 5 5`, `k = 10`. Crate 4 pehla 6 leti hai. Agli bina use crate doosra 6 hai; wo scan karti hai aur doosra 4 leti hai. Crate 5 (pehli) doosra 5 leti hai. Teesra 5 ant tak scan karta hai aur kuch nahi paata. 3 pallets: groups 4 aur 6 se `min(2, 2) = 2`, aur group 5 se `3 / 2 = 1`, theek seema. Greedy ko chaalaak nahi hona pada; bas group ki har crate kisi bhi doosri jitni achhi honi chahiye thi.

Ye kitna slow hai? Jab kisi crate ko partner nahi milta, wo har baad wali crate scan karti hai. Sabse bure case me kisi crate ka partner hai hi nahi, jaise `k = 1000` ke saath har load remainder 1 de. Tab crate `i` `n - i` crates scan karti hai, `n = 2 · 10^5` ke liye lagbhag `n^2 / 2 = 2 · 10^10` checks. Hamara C++ version aise tests par 1 second ki limit ke saamne 10 seconds se zyada chalta hai. Seedhe random loads aur `k = 1000` par bhi ye 3 seconds se zyada leta hai, kyunki crate ko aksar apne partner remainder se milne se pehle saikdon crates scan karni padti hain.

Barbaadi kahan hai? Har scan wahi sawaal poochhta hai, "kya remainder `s` ki koi bina use crate hai?", aur ek-ek crate dekhkar jawab deta hai. Har remainder ki crates ginna iska jawab ek baar me de deta hai.

### Optimal

**Step 1: remainders gino.** Har crate ke liye `r = w % k`, aur hash map me `cnt[r] += 1`. (Sorted map bhi chalta hai; har step par `O(log n)` lagta hai.)

**Step 2: groups ki jodi banao.** Map ke har remainder `r` ke liye `s = (k - r) % k` lo.

- Agar `r == s`, group apne aap se judta hai: `cnt[r] / 2` jodo. Ye `r = 0` ke liye hota hai, aur jab `k` even ho to `r = k / 2` ke liye.
- Agar `r < s`, group, group `s` se judta hai: `min(cnt[r], cnt[s])` jodo, jahan missing `s` 0 ginta hai.
- Agar `r > s`, chhod do: groups ki ye jodi `s` par pehle hi gin li gayi.

Example 1 chalaate hain. Map hai `{0: 2, 1: 2, 2: 2, 3: 1}`.

| r | s = (4 - r) % 4 | case | adds | pallets |
|---|---|---|---|---|
| 0 | 0 | self | 2 / 2 = 1 | 1 |
| 1 | 3 | r < s | min(2, 1) = 1 | 2 |
| 2 | 2 | self | 2 / 2 = 1 | 3 |
| 3 | 1 | r > s | skip | 3 |

3 pallets, jaise haath se.

Example 2, `k = 5`, map `{0: 3, 2: 2, 3: 1}`: `r = 0` jodta hai `3 / 2 = 1`; `r = 2` ka `s = 3`, jodta hai `min(2, 1) = 1`; `r = 3` ka `s = 2`, chhoda gaya. Total 2.

Example 3, `k = 10`, map `{4: 2, 5: 3, 6: 2}`: `r = 4` ka `s = 6`, jodta hai `min(2, 2) = 2`; `r = 5` ka `s = 5`, jodta hai `3 / 2 = 1`; `r = 6` chhoda gaya. Total 3.

Example 4, `k = 7`, map `{3: 4}`: `r = 3` ka `s = 4`, jodta hai `min(4, 0) = 0`. Total 0.

**C++.**

```cpp
map<long long, long long> cnt;
for (long long x : w) cnt[x % k]++;
long long pairs = 0;
for (auto& [r, c] : cnt) {
    long long s = (k - r) % k;
    if (r == s) {
        pairs += c / 2;
    } else if (r < s) {
        auto it = cnt.find(s);
        long long other = (it == cnt.end()) ? 0 : it->second;
        pairs += min(c, other);
    }
}
```

`cnt[s]` ki jagah `cnt.find(s)` use hua hai, kyunki `cnt[s]` loop chalte hue map me nayi key insert kar deta. `std::map` ke saath wo insert loop nahi todta, par ye buri aadat hai: `unordered_map` ke saath loop ke beech insert table ko rehash karke loop tod sakta hai.

**Java.**

```java
TreeMap<Long, Integer> cnt = new TreeMap<>();
for (long x : w) cnt.merge(x % k, 1, Integer::sum);
long pairs = 0;
for (Map.Entry<Long, Integer> e : cnt.entrySet()) {
    long r = e.getKey();
    int c = e.getValue();
    long s = (k - r) % k;
    if (r == s) {
        pairs += c / 2;
    } else if (r < s) {
        int other = cnt.getOrDefault(s, 0);
        pairs += Math.min(c, other);
    }
}
```

`getOrDefault` sirf padhta hai, to loop ke dauraan map nahi badalta. `HashMap` bhi aise hi chalta hai; `TreeMap` bas dry run ko remainders kram se dikhaata hai.

**Ek aur tareeka, map ki jagah sorting.** `n` remainders sort karo. Barabar remainders ab runs me saath khade hain, to 1 pass har run ki length `cnt[r]` deta hai. Partner ka `cnt[s]` dhoondhne ke liye sorted array par closed template se do baar binary search karo: pehla index jiski value `≥ s` hai, aur pehla index jiski value `> s` hai. Antar hi ginti hai. Hamara C solution theek yahi karta hai, kyunki C me built-in hash map nahi hai. Isme `O(n log n)` lagta hai, phir bhi limit ke kaafi andar.

**Loads sort karke 2 pointers kyun nahi?** Jodi banane ki bahut si problems ("sabse halki ko sabse bhaari ke saath jodo taaki har jodi limit ke andar rahe") sort karke aur 2 pointers andar chalakar hal hoti hain. Ye tab chalta hai jab shart monotone ho: agar sabse halki crate sabse bhaari ke saath nahi ja sakti, to kisi ke saath nahi ja sakti. Divisibility monotone nahi hai. `k = 4` aur sorted loads `1 2 3 6` ke saath jodi `1 + 6 = 7` fail hoti hai, par kisi pointer ke paas hilne ka kaaran nahi: 1, 3 se fit hota hai (`1 + 3 = 4`), aur 6, 2 se (`6 + 2 = 8`), dono beech me. Loads ka kram kuch nahi batata ki kaun kisse fit hota hai. Sirf remainders batate hain. Yahan sorting sirf barabar remainders ko group karne ka tareeka hai, jaise C solution me.

**Complexity boxes.** Brute force O(n^2) hai. Hash map ke saath ginti O(n) hai, aur jodi banana har remainder ek baar dekhta hai. Humein saare `n` loads padhne hain, to hum O(n) se behtar nahi kar sakte.

## Code likho

3 tarah ke groups saaf hon to code chhota hai. Pehle sanity checks:

- Kya partner `(k - r) % k` hai, taaki 0, 0 se jude?
- Kya groups ki har jodi ek baar (`r < s`) gini gayi, do baar nahi?
- Kya self groups (`r == s`) `cnt / 2` jodte hain, neeche round karke, `cnt` nahi?
- Kya missing partner group 0 padha jaata hai, loop ke dauraan map me insert kiye bina?
- Kya `k = 1` chalta hai? Har remainder 0 hai, to jawab `n / 2` hai.
- Kya odd `k` chalta hai? Tab 0 ke alawa kisi `r` ke liye `r == s` nahi hota.

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` loads hain, lagbhag 800 KB. C++ `ios::sync_with_stdio(false)` ke saath `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah chhoti `In` class. Java me `HashMap<Long, Integer>` har key ko box karta hai; `2 · 10^5` crates ke liye ye theek hai, aur limits isi ko dhyaan me rakhkar chuni gayi hain.

**`%` aur negative numbers ke baare me.** Yahan saare loads positive hain, to har language me `w % k` 0 aur `k - 1` ke beech hai. Agar loads negative ho sakte, to C++ aur Java negative remainder dete (`-3 % 4 == -3`), aur tumhe `((w % k) + k) % k` chahiye hota. Python ka `%` positive `k` ke liye pehle se non-negative hai. Follow-ups ke liye ye yaad rakhne layak hai.

**Brute force se test karo.** Ek chhota script jo `n` 10 tak aur `k` 8 tak ke random loads banaye, dono programs chalaaye aur pehle antar par ruke, `k - r` bug (`k` ke koi bhi 2 multiples), `min(c, c)` bug (koi bhi even `k` jisme remainder `k / 2` ki 2 crates hon) aur double count (lagbhag koi bhi input) kuch hi koshishon me pakad leta hai. Greedy ke liye, 10 tak crates wale inputs par saari matchings ki poori search confirm karti hai ki wo optimal hai.

[[code-tabs]]

Python, C++, Java aur JavaScript versions same 2 passes karte hain: remainders gino, phir remainders dekho aur har tarah ke group ke liye sahi maatra jodo. C version remainders sort karta hai aur partner counts binary search se dhoondhta hai. JavaScript me har load aur `k` zyada se zyada `10^9` hai, to seedhe numbers aur `%` exact hain.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum dekhenge map remainders se bharta hai, aur phir har tarah ka group apne pallets jodta hai.

[[visual:crate-pairs-dry-run]]

Map ant me `0: 2, 1: 2, 2: 2, 3: 1` hai. Group 0 1 pallet deta hai, groups 1 aur 3 `min(2, 1) = 1` dete hain, aur group 2 1 deta hai. Kul 3.

**Time complexity:** hash map ke saath expected O(n) (sorted map ya sorting ke saath O(n log n)), `n = 2 · 10^5` par scanning brute force ke lagbhag `2 · 10^10` checks ke muqable.

**Space complexity:** map ke liye O(n), har crate ki zyada se zyada 1 entry. Ye kabhi `k` par nirbhar nahi, jo maayne rakhta hai kyunki `k` `10^9` ho sakta hai.

**Limits par jawab kaisa dikhta hai.** `2 · 10^5` crates jinka remainder 0 hai, unka jawab `10^5` hai, sabse zyada mumkin. Remainder `k / 2` ki `199999` crates, odd ginti, ka jawab `99999` hai aur 1 crate intezaar karti hai. `k = 1000` ke saath remainder 1 ki `2 · 10^5` crates ka jawab 0 hai, scanning brute force ka sabse slow case. Ye 3 hidden tests me hain.

Dilchasp observations:

- **"`k` se divisible" remainder ki problem hai.** Ek baar har number apna remainder ban gaya, to jodi ki shart hai "`r` milta hai `(k - r) % k` se".
- **Matching ki problem ginti me bikhar gayi.** Crates ki compatibility ki shakal bahut khaas hai: poore groups poore groups se fit hote hain. Isiliye greedy chalta hai aur isiliye formula hai.
- **2 groups khaas hain.** 0 aur `k / 2` apne khud ke partner hain. Is problem ka har bug inme se kisi ek me, ya group jodi ko do baar ginne me rehta hai.
- **Map ka size `n` par nirbhar hai, `k` par nahi.** `k` `10^9` tak hone par `k` size ka array sawaal se bahar hai, par zyada se zyada `n` alag remainders aate hain.
- **Brute force ek sahi greedy hai.** Ye sirf isliye slow hai kyunki ye partners ek-ek crate karke dhoondhta hai.

Humne kaise test kiya:

- Greedy brute force ne har chhota test check kiya, aur exhaustive search ne chhote inputs par greedy check kiya.
- `k` ke multiples wale loads (aur `k = 1`) `k - r` partner pakadte hain.
- Even `k` jisme odd aur even size ka `k / 2` group ho, `min(c, c)` pakadta hai.
- Lagbhag har sample groups ko do baar ginna pakadta hai.
- Bahut alag size ke groups (remainder 1 ki bahut crates, `k - 1` ki kam) `min` check karte hain.
- Bina partners, ya kam partners wali `2 · 10^5` crates O(n^2) scan pakadti hain.

Aam galtiyan:

- Partner ko `k - r` likhna, taaki remainder 0 kabhi na jude.
- `k / 2` ko 2 groups maan kar `min(c, c) = c` jodna.
- Har `r` ke liye `min(cnt[r], cnt[k - r])` jodna, har group jodi do baar ginna.
- Pallets ki jagah "chalne wali jodiyan" (`cnt[r] · cnt[k - r]`) ginna, ek alag problem se.
- `k` size ka array use karna, jo `k = 10^9` par fail hota hai.
- Loads ko set me daalna, taaki same load wali 2 crates 1 crate ban jaayein.

Is chapter ki related problems: `matching-letter-tiles-pairs` (2 hisse jo ek fix poore ko poora karte hain, map me dhoondhe gaye), `least-frequent-badge` (seedha count map) aur `trim-k-outliers` (ek aur problem jahan sorting aur ginti har choice try karne ki jagah lete hain).

Interview follow-ups:

- **Agar loads negative ho sakein to?** C++ aur Java me `((w % k) + k) % k` use karo, phir wahi ginti.
- **Agar har crate ko pallet par jaana ho: kya sab ja sakti hain?** Check karo ki har group jodi me `cnt[r] == cnt[k - r]` ho aur self groups ki ginti even ho.
- **Agar pallet 3 crates le to?** Tab shart `r1 + r2 + r3 ≡ 0 (mod k)` hai, aur groups itni aasaani se jodi nahi banaate; chhote `k` ke liye ye remainders ke triples par ginti ki problem ban jaati hai.
- **Agar crates ki value ho aur load hui crates ki sabse badi kul value chahiye to?** Group jodi ke andar dono taraf value se sort karo aur sabse keemti pehle jodo; groups ab bhi alag hain.
- **Agar batana ho ki kaunsi crates saath jaati hain to?** Har remainder ke liye ginti ki jagah crate indexes ki list rakho, aur 2 lists se pop karo.

**Revision card:** remainder `r = w % k`; partner `(k - r) % k`; map me gino; `r < s` jodta hai `min(cnt[r], cnt[s])`; `r == s` (0 aur `k / 2`) jodta hai `cnt / 2`; O(n).

**Jab ek jodi ko jodkar `k` ka multiple banna ho, remainders me socho: har remainder ka theek 1 partner remainder hai, to groups gino aur unki jodi banao, un 2 groups ka khaas dhyaan rakhte hue jo apne khud ke partner hain.**
