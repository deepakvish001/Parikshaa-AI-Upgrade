## Samasya

**Ids ki 2 lists `A` aur `B` di hain, 3 sorted lines print karo: dono lists ki alag ids, sirf `A` wali ids, aur sirf `B` wali ids. Har line is se shuru hoti hai ki usme kitni ids hain.**

```
Input:
6 5
105 230 105 412 87 230
412 87 999 87 15

Output:
2 87 412
2 105 230
2 15 999
```

87 aur 412 dono registers me hain. 105 aur 230 sirf `A` me hain, aur har ek ek baar ginta hai jabki wo 2 baar likha hai. 999 aur 15 sirf `B` me hain, aur line par wo badhte order me aate hain: 15, phir 999.

## Samasya samjho

Turant code par mat koodo. Har alag id 3 groups me se theek 1 ki hai:

- **Dono me:** wo `A` me aur `B` me aati hai.
- **Sirf `A` me:** wo `A` me aati hai par `B` me nahi.
- **Sirf `B` me:** wo `B` me aati hai par `A` me nahi.

Jo id kisi list me nahi aati wo hamare liye hai hi nahi. To 3 groups saari alag ids ko baant dete hain, koi id 2 groups me nahi.

Ab wo details jo output tay karti hain:

- **Repeats ek baar ginte hain.** Agar 105 `A` me 2 baar likha hai, to bhi wo 1 student hai. Wo apni line par ek baar aata hai, aur count me 1 jodta hai.
- **Har line sorted hai, chhoti id pehle.** Registers ka order maayne nahi rakhta.
- **Har line apne count se shuru hoti hai.** Bina ids wala group line `0` print karta hai.

Hal pata nahi, par dhaancha pata hai:

```
read A and B -> remove repeats -> split the ids into 3 groups -> sort each group -> print 3 lines
```

> **Note:** **Set** har value zyada se zyada ek baar rakhta hai aur "kya x yahan hai?" ka jawab jaldi deta hai. Hash set (C++ me `unordered_set`, Java me `HashSet`) iska jawab average O(1) time me deta hai. Repeats hatana aur membership check karna theek wahi 2 kaam hain jo is samasya ko chahiye.

### Input ke sawaal

- Lists kitni lambi hain? **Har ek 1 se 4 · 10^4 ids tak.**
- Id kitni badi hai? **1 se 10^9 tak.** Ye C++ aur Java me `int` me aa jaati hai, kyunki `int` 2,147,483,647 tak rakhta hai. Hum ids jodte nahi, to kuch overflow nahi ho sakta.
- Kya id repeat ho sakti hai? **Haan, 1 list ke andar,** aur wo dono lists me bhi aa sakti hai.

### Output ke sawaal

- Kitni lines? **Hamesha 3,** tab bhi jab koi group khaali ho.
- Line par kya hai? **Count, phir ids badhte order me,** spaces se alag.
- Kya jawab unclear ho sakta hai? **Nahi.** Groups tay hain, aur sorting order tay karti hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch list jodiyon ko haath se baant-te hain.

**Example 1:** `A = 105 230 105 412 87 230`, `B = 412 87 999 87 15` → `2 87 412`, `2 105 230`, `2 15 999`.

**Kyun ye example?** Isme dono lists me repeats hain, aur saare 3 groups me. Jo hal original lists par chale wo 105 aur 230 do do baar print karta hai. Aur `B` ki ids order 999, 15 me aati hain, to jo hal input order rakhe wo unhe galat order me print karta hai.

**Example 2:** `A = 5 3 1`, `B = 6 4` → `0`, `3 1 3 5`, `2 4 6`.

**Kyun ye example?** Kuch share nahi hota, to pehli line me koi id nahi aur wo sirf `0` hai. Ye check karta hai ki khaali group bhi apni line print kare.

**Example 3:** `A = 8 8 8`, `B = 8` → `1 8`, `0`, `0`.

**Kyun ye example?** 1 student ne id Shanivaar ko 3 baar aur Ravivaar ko ek baar likhi. Jawab dono wale group me 1 id hai, 3 nahi, aur baaki 2 lines khaali hain.

Haath se humne kya kiya? Pehle humne repeats kaate, to har list alag ids ka set ban gayi. Phir `A` ki har id ke liye poocha "kya ye `B` me hai?", aur `B` ki har id ke liye poocha "kya ye `A` me hai?". Sawaal "kya ye doosri list me hai?" worst case me lagbhag 8 · 10^4 baar poocha jaata hai, to ise fast hona chahiye.

Observations:

- **Repeats hatana set banana hai.** Har id ko set me insert karo, aur repeats apne aap gayab ho jaate hain.
- **3 groups 2 membership checks se aate hain.** `A` ki id ke liye: `B` me → dono, warna sirf `A`. `B` ki id ke liye: `A` me nahi → sirf `B`. `B` ki jo ids `A` me hain wo pehle se pehli line par hain.
- **Sorting aakhir me aati hai.** Har group pehle ikattha hota hai aur baad me sort.

### Brute force

Seedha tareeka repeats hatata hai aur doosri list scan karke membership check karta hai.

```
for each different id x of A:
    if x appears somewhere in B (scan B): both.add(x) else onlyA.add(x)
for each different id y of B:
    if y does not appear in A (scan A): onlyB.add(y)
sort both, onlyA, onlyB and print them
```

Ye saaf taur par sahi hai: har id groups ki definition se apne group me jaati hai.

Par har scan poori list par chalta hai. Har taraf 4 · 10^4 alag ids ke saath pehla loop lagbhag 4 · 10^4 · 4 · 10^4 = 1.6 · 10^9 comparisons karta hai, aur doosra loop utne hi aur. Kul lagbhag 3.2 · 10^9, bahut slow. Chhoti lists par achha checker hai.

### Optimal

Har scan ko hash set ke lookup se badlo.

**Step 1: 2 sets banao.** `A` ki har id `sa` me aur `B` ki har id `sb` me insert karo. Repeats gayab: 105 ko doosri baar insert karna kuch nahi badalta.

**Step 2: baanto.** `sa` par chalo. Har `x` ke liye, agar `sb` me `x` hai, to use `both` me jodo, warna `onlyA` me. Phir `sb` par chalo. Har `y` jo `sa` me nahi, use `onlyB` me jodo.

**Step 3: sort karo aur print karo.** 3 lists sort karo, aur har ek ko uske size ke baad uski ids ki tarah print karo.

Chalo Example 1 chalate hain:

- `sa = {105, 230, 412, 87}` aur `sb = {412, 87, 999, 15}`. 6 ids 4 bani, aur 5 ids 4 bani.
- `sa` par chalo: 105 `sb` me nahi, to `onlyA`. 230 `sb` me nahi, to `onlyA`. 412 `sb` me hai, to `both`. 87 `sb` me hai, to `both`.
- `sb` par chalo: 412 aur 87 `sa` me hain, to unhe chhod do. 999 aur 15 nahi hain, to `onlyB`.
- Sort: `both = 87 412`, `onlyA = 105 230`, `onlyB = 15 999`.

Output `2 87 412`, `2 105 230`, `2 15 999` hai. Self-check ke liye, 3 counts jod kar 2 + 2 + 2 = 6 bante hain, dono lists ko milakar alag ids ki ginti.

Example 3 repeats ka extreme case hai. `A = 8 8 8` `sa = {8}` deta hai, aur `B = 8` `sb = {8}` deta hai. `sa` par walk 8 ko `sb` me paata hai, to `both = 8`. `sb` par walk 8 ko `sa` me paata hai aur chhod deta hai. To lines `1 8`, `0` aur `0` hain. Input me 4 ids, jawab me 1 student.

**Ordered set kyun nahi?** C++ `set` aur Java `TreeSet` apne elements sorted rakhte hain, to un par chalna bina extra sort ke badhta order deta hai. Ye bhi achha hal hai. Tab har insert aur har lookup average O(1) ki jagah O(log n) kharcha karta hai, to kul ab bhi O((n + m) log (n + m)) hai. Is chapter me hum lookups ke liye hash set use karte hain aur aakhir me sirf groups sort karte hain, jo 2 kaam, "kya ye hai?" aur "kis order me?", saaf alag rakhta hai. Practice me hash version aksar thoda fast hota hai, kyunki sort ek baar seedhe numbers par chalta hai.

**C++: `count` ke saath `unordered_set<int>`.**

```cpp
unordered_set<int> sa, sb;
for (int x : A) sa.insert(x);
for (int x : B) sb.insert(x);
for (int x : sa) {
    if (sb.count(x)) both.push_back(x);
    else onlyA.push_back(x);
}
for (int x : sb)
    if (!sa.count(x)) onlyB.push_back(x);
sort(both.begin(), both.end());   // and the same for onlyA, onlyB
```

`sb.count(x)` 1 return karta hai agar `x` set me hai aur 0 agar nahi. Map par `operator[]` ke ulat, ye kabhi kuch insert nahi karta. Jo value pehle se hai uska `insert` kuch nahi karta, aur isi tarah repeats gayab hote hain.

**Java: `contains` ke saath `HashSet<Integer>`.**

```java
HashSet<Integer> sa = new HashSet<>(), sb = new HashSet<>();
for (int x : a) sa.add(x);
for (int x : b) sb.add(x);
for (int x : sa) {
    if (sb.contains(x)) both.add(x);
    else onlyA.add(x);
}
for (int x : sb) if (!sa.contains(x)) onlyB.add(x);
Collections.sort(both);   // and the same for onlyA, onlyB
```

`HashSet` element ko `hashCode` se dhoondhta hai aur phir `equals` se pakka karta hai. `Integer` dono ko value se define karta hai, to 87 rakhne wale 2 `Integer` objects same element gine jaate hain. Ye wahi rule hai jo map keys ka hai: set element content se compare hona chahiye.

**Python aur JavaScript.** Python ka `set` wahi kaam karta hai, aur `x in sb` O(1) check hai. Python `set` me dono aur difference ke liye `&` aur `-` bhi hain. JavaScript `has` ke saath `Set` use karta hai. Wahan sort par dhyaan do: bina comparator ke `ids.sort()` ids ko **text** ki tarah compare karta hai, to `10` `9` se pehle aata hai. Jaise, `[9, 10, 100, 2].sort()` `[10, 100, 2, 9]` deta hai, kyunki text "10" "1" se shuru hota hai, jo "2" aur "9" se pehle aata hai. Reference `(x, y) => x - y` deta hai, jo `[2, 9, 10, 100]` deta hai. C reference ke paas hash set nahi hai. Wo dono lists sort karta hai, repeats hatata hai, aur 2 sorted lists par saath chalta hai, jo 3 groups pehle se sorted bhi deta hai.

**Ye sahi kyun hai?** Step 1 ke baad `sa` me theek `A` ki alag ids hain, aur `sb` me `B` ki. `sa` ki har id `both` me theek tab jaati hai jab wo `sb` me bhi ho, warna `onlyA` me. `sb` ki har id jo `sa` me nahi `onlyB` me jaati hai. `sb` ki jo ids `sa` me hain wo pehle se `both` me hain. To har alag id theek 1 sahi group me, ek baar, pahunchti hai. Step 3 har group ko badhte order me rakhta hai.

Ab lalchane wale galat raaste.

Pehla hai sort chhodna. Step 2 ke baad 3 groups sahi hain, aur set "saaf suthra" lagta hai, to sort kyun karein? **Lekin ye galat jawab deta hai!** Hash set apne elements apne andar ke buckets ke order me deta hai, values ke order me nahi. Example 1 par bina sort wale C++ program ne doosri line par `2 230 105` print kiya. Ids sahi thi, order nahi. Order library version, buckets ki ginti aur inserts ke order par bhi depend karta hai, to ek machine se doosri par badal bhi sakta hai. Statement badhta order maangta hai, to hamein khud banana padega.

> **Note:** `unordered_set`, `unordered_map`, `HashSet` aur `HashMap` ka iteration order tay nahi hai. Jab output ko order chahiye to us order me kabhi print mat karo. Elements ikatthe karo, phir sort karo, ya `set` ya `TreeSet` jaisa ordered container use karo.

Chhote tests ye bug chhupa sakte hain. Java me chhoti `Integer` values aksar kismat se `HashSet` se badhte order me nikalti hain, kyunki `Integer` ka hash khud value hai. Example 2 me C++ version ne bhi sanyog se `1 3 5` print kiya. Sirf badi ids, jaise hidden tests me 10^9 tak wali, asli behaviour dikhati hain.

Doosra galat raasta lookups ke liye set use karta hai par **original** lists par chalta hai. Ye `for (int x : sa)` ki jagah `for (int x : a)` likhta hai. Har check fast aur sahi hai, par Example 1 me ye 105 ko `onlyA` me 2 baar daalta hai aur `4 105 105 230 230` print karta hai. Repeats walk se pehle gayab hone chahiye, to sets par chalo.

Teesra galat raasta wo brute force hai jisme set ki jagah list hai. Python me `x in b` bilkul `x in sb` jaisa dikhta hai, par list par wo har element scan karta hai. Har taraf 4 · 10^4 alag ids ke saath ye lagbhag 3.2 · 10^9 comparisons hain, aur judge use rok deta hai. Code O(n) dikhta hai. Container use O(n · m) bana deta hai.

> **Note:** `x in container` utna kharcha karta hai jitna container karwaye: hash set ke liye average O(1), list ke liye O(n). Code ki wahi line fast ya slow ho sakti hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya dono lists hash sets me badli hain, taaki repeats gayab hon?
- Kya hum sets par chalte hain, original lists par nahi?
- Kya `sb` par walk sirf wo ids jodta hai jo `sa` me nahi?
- Kya har group print se pehle sort hota hai, JavaScript me numeric comparator ke saath?
- Kya har line apne count se shuru hoti hai, aur khaali group `0` print hota hai?
- Kya input fast padha jaata hai, aur output 1 string me banta hai?

[[code-tabs]]

C++ aur Java code step by step milte hain: ids ko 2 hash sets me padho, membership checks ke saath pehle `sa` aur phir `sb` par chalo, 3 groups sort karo, aur har ek ko pehle uske size ke saath print karo. Dono shuru me sets me jagah reserve karte hain, list ki length ka lagbhag 2 guna, taaki sets baar baar na badhein. Java numbers ek chhote byte reader se padhta hai, kyunki `Scanner` se 8 · 10^4 numbers slow honge.

## Jaancho aur seekho

Chalo code ko `A = 4 7 4 9 2` aur `B = 9 3 7 3` par chalate hain. Hum har id ko apne group me jaate hue dekhte hain, phir 3 sorted lines.

[[visual:sets-dry-run]]

Sets `{2, 4, 7, 9}` aur `{3, 7, 9}` hain. 7 aur 9 dono me hain. 2 aur 4 sirf `A` me hain. 3 sirf `B` me hai, aur uski 2 copies ek baar ginti hain. Output `2 7 9`, `2 2 4` aur `1 3` hai.

**Time complexity:** sets banana aur membership checks average O(n + m) lete hain. Groups sort karna kul `k` alag ids ke liye O(k log k) leta hai. Kul milake O((n + m) log (n + m)). n = m = 4 · 10^4 ke liye ye lagbhag 1.3 · 10^6 steps hain.

**Space complexity:** 2 sets aur 3 groups ke liye O(n + m).

Dilchasp observations:

- **Set repeats muft me hatata hai.** Jo value pehle se hai use insert karna kuch nahi karta.
- **2 sets saare 3 groups dete hain.** Intersection, A minus B aur B minus A ko sirf "contains" checks chahiye.
- **Hash order koi order nahi hai.** Ye wahi hai jo buckets dete hain, aur runs, machines aur library versions ke beech badal sakta hai.
- **Counts self-check hain.** 3 counts jod kar `A` aur `B` ko milakar alag ids ki ginti bante hain.

Humne kaise test kiya:

- Brute force ne, lists scan karke, har chhota test check kiya.
- Random order me 10^9 tak ki ids hash order me print karne ko pakadti hain.
- Bahut repeats wali lists original lists par chalne ko pakadti hain.
- Har taraf 4 · 10^4 alag ids, aadhi shared, list scan ko pakadti hain.
- 1 se 10 digits ki ids text sort ko pakadti hain, jaise JavaScript ka default `sort()`.
- Kuch share na karne wali lists, aur same ids wali lists, khaali lines check karti hain.

Aam galtiyan:

- Hash set ke order me print karna.
- Original lists par chalna, taaki repeats print hon.
- Jahan set chahiye wahan list use karna, taaki har check scan ho.
- Har line ki shuruaat me count bhoolna, ya khaali line chhod dena.
- JavaScript me numbers ko bina comparator sort karna.

Is chapter ke related problems: `distinct-visitor-count` (alag ids ginne ke liye hash set) aur `pair-sum-count` ("kya saathi yahan hai?" ke liye hash lookups).

Interview follow-ups:

- **Agar lists pehle se sorted hon to?** Unpar 2 indices ke saath saath chalo, jaise C reference karta hai. Ye bina kisi hash set ke O(n + m) hai.
- **Agar sirf counts chahiye, ids nahi?** Sort chhodo, aur poora kaam average O(n + m) hai.
- **Agar 3 ya zyada registers hon aur wo ids chahiye jo sab me hon?** Id se un registers ki ginti tak ka hash map rakho jinme wo aati hai, har register ek baar gino, aur wo ids rakho jinka count registers ki ginti ke barabar ho.
- **Agar roll ids me letters hon, jaise `KT2041`?** `unordered_set<string>` ya `HashSet<String>` use karo. Steps nahi badalte, par tab sort dictionary order hai, to office se tay karo ki `KT9` `KT10` se pehle aana chahiye ya nahi. Agar nahi, to pehle length se aur phir text se sort karo.
- **Agar memory tight ho aur ids chhoti hon, maan lo 10^6 tak?** Hash sets ki jagah id se indexed booleans ke 2 arrays use karo, aur ids par 1 se upar chalo, jo sorted order bhi muft me deta hai.

**Revision card:** 2 hash sets repeats hatate hain; `sa` ki id → both agar `sb` me ho, warna sirf `A`; `sb` ki id jo `sa` me nahi → sirf `B`; print se pehle har line sort karo; O((n + m) log (n + m)); kabhi hash order me print mat karo, kabhi original lists par mat chalo, kabhi list me membership check mat karo.

**Hash set batata hai ki kya hai, kabhi nahi ki kis order me: membership usse check karo, phir output ke liye sort karo.**
