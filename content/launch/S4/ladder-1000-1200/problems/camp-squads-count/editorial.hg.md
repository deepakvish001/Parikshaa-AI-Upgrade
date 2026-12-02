## Samasya

**`t` tests hain. Har ek me `n` players ki skills `s[1..n]` hain. Squad tab ready hai jab (uska size) · (uski sabse kam skill) ≥ `x`. Har player zyada se zyada 1 squad me hai. Ready squads ki sabse badi ginti print karo.**

```
Input:
2
5 10
7 11 2 9 5
3 100
20 30 40

Output:
2
0
```

Pehle test me 11 skill wala player akela ready squad hai, kyunki `1 · 11 = 11 ≥ 10`. 9 aur 7 wale players milkar ek aur banaate hain: `2 · 7 = 14 ≥ 10`. Bache 2 players, 5 aur 2 wale, zyada se zyada `2 · 2 = 4` dete hain. To jawab 2 hai. Doosre test me sab 3 players bhi sirf `3 · 20 = 60 < 100` dete hain, to koi squad ready nahi aur jawab 0 hai.

## Samasya samjho

Ye ladder ki problem hai, to statement ek camp ka haal sunata hai, algorithm nahi. Niyam ko dhyaan se dekhte hain, kyunki sab kuch usi se nikalta hai.

Squad ki value **size guna sabse kam skill** hai. Squad ki sirf 2 baatein maayne rakhti hain: usme kitne players hain, aur uska sabse kamzor player kaun hai. Baaki players ki skills ka koi fark nahi, bas wo sabse kamzor se kam na hon. Skills `50, 50, 4` wale 3 ke squad ki value `3 · 4 = 12` hai, `4, 4, 4` jitni hi. Yahi pehla mazboot ishaara hai: **mazboot players "barbaad" hote hain jab wo aise squad me baithte hain jiska sabse kamzor player kamzor ho.**

Har player zyada se zyada ek baar use ho sakta hai, aur players bahar chhoote ja sakte hain. Hume zyada se zyada ready squads chahiye, sabse mazboot squads nahi. Jo squad bade fark se ready hai wo utna hi ginta hai jitna 1 ke fark se ready wala.

Wo details jo output tay karti hain:

- **Mazboot player akela squad ho sakta hai.** Agar `s[i] ≥ x`, to `1 · s[i] ≥ x`.
- **"Kam se kam `x`".** Theek `x` ke barabar value ready hai.
- **Jawab 0 ho sakta hai.** Agar sab `n` players milkar bhi ready na hon.
- **`x` bada hai.** `10^15` tak, aur `size · skill` `2 · 10^5 · 10^9 = 2 · 10^14` tak ho sakta hai. Dono ko 64 bits chahiye.
- **Kai tests.** 1 file me `10^4` tak tests, par `n` ka jod zyada se zyada `2 · 10^5` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read t -> for each test: read n, x, s -> form as many ready squads as possible -> print the count
```

> **Note:** Jab group ki value sirf uske size aur minimum par nirbhar ho, to items sort karo. Sorted order me "group ka minimum" ban jaata hai "aakhri joda gaya item", jisse niyam ko track karna aasaan ho jaata hai.

### Input ke baare me sawaal

- 1 test me kitne players? **1 se `2 · 10^5` tak.**
- Player kitna mazboot ho sakta hai? **1 se `10^9` tak.**
- `x` kitna bada? **1 se `10^15` tak.** Ise 64-bit number ki tarah padho.
- Kya skills sorted hain? **Nahi.**

### Output ke baare me sawaal

- Kya print hota hai? **Har test ka 1 integer, har ek apni line par.**
- Kya ye 0 ho sakta hai? **Haan,** jaise Sample 1 ke doosre test me.
- Kya ye `n` ho sakta hai? **Haan,** jab har player akela kam se kam `x` ho.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `x = 10`, skills `7 11 2 9 5` → `2`.

**Kyun ye example?** Isme ek player akela ready hai (11), ek joda ready hai (9 aur 7), aur bache hue kuch nahi bana sakte. Ye dikhata hai ki kuch players ko bahar chhodna hi behtar hai.

**Example 2:** `x = 6`, skills `1 6 3 3` → `2`.

**Kyun ye example?** Sabse kamzor player, 1, ko 6 tak pahunchne ke liye apne saath 6 players chahiye, aur sirf 4 hain. Yahan sabse kamzor player se squads shuru karna jaal hai: ye 6 ko 1 ke paas rakhkar barbaad karta hai. Sahi plan hai `6` akela aur `3, 3` saath.

**Example 3:** `x = 3000000000`, skills `1000000000 1000000000 1000000000` → `1`.

**Kyun ye example?** Akele ready squad ki value `3 · 10^9` hai, theek `x`, aur wo number 32-bit `int` me nahi aata (uski sabse badi value 2147483647 hai). Ye `≥` aur product ka type dono check karta hai.

Example 1 par index 0 se shuru karte hain, skills ko sabse mazboot se sabse kamzor tak sort karke: `11 9 7 5 2`. Hum list me neeche chalte hain aur ek baar me 1 squad banaate hain:

- 11 lo. Squad `{11}` hai, size 1, sabse kamzor 11. `1 · 11 = 11 ≥ 10`: ready. Band karo.
- 9 lo. Naya squad `{9}`, size 1, sabse kamzor 9. `1 · 9 = 9 < 10`: abhi nahi.
- 7 lo. Squad `{9, 7}`, size 2, sabse kamzor 7. `2 · 7 = 14 ≥ 10`: ready. Band karo.
- 5 lo. Naya squad `{5}`: `5 < 10`.
- 2 lo. Squad `{5, 2}`: `2 · 2 = 4 < 10`. List khatam; ye squad ready nahi, aur iske players bahar rehte hain.

2 squads. Is chaal ka mukhya tathya dekho: **jab hum sabse mazboot se sabse kamzor ki taraf chalte hain, to abhi joda gaya player hamesha abhi ke squad ka sabse kamzor hota hai.** To squad ki value bas `size · (current skill)` hai, aur hum ise O(1) me check kar sakte hain.

Aage badhne se pehle statement ko ladder problem ki tarah padhte hain aur poochhte hain ki kaun se shabd kis tool ki taraf ishaara karte hain:

- **"Ready squads ki sabse badi ginti"** ek ginti ko maximum karne ko kehta hai, players zyada se zyada ek baar use hote hain. Aisi ginti wali problems aksar greedy hoti hain: ek baar me 1 group, jitna sasta ho sake utna, banao.
- **"(number of players) · (lowest skill)"** kehta hai ki sirf size aur minimum maayne rakhte hain. Jab items sorted order me aayein to minimum track karna aasaan hai.
- **"Kuch players bahar chhoote ja sakte hain"** matlab sabko jagah dena zaroori nahi, to greedy sabse kamzor bache hue players ko bina nuksaan chhod sakta hai.
- **Limits, `n` ka jod `2 · 10^5` tak,** ek sort aur 1 pass allow karti hain, par positions ke sab jodon par DP nahi.

"Sort karo, phir har group jitna sasta ho sake utna banao" sorting ke baad greedy ki pehchaan hai. Mushkil hissa code nahi balki ye proof hai ki ye optimal hai, to hum ise neeche saabit karenge.

Observations:

- **Sabse mazboot se sabse kamzor tak sort karne se abhi ke squad ka sabse kamzor player pata rehta hai.** Wo sabse naya wala hai.
- **Squad ready hote hi band karna kabhi nuksaan nahi karta.** Ready squad me aur players jodne se wo kisi kaam ke tarike se "aur ready" nahi hota; wo bas aise players kharch karta hai jo agla squad shuru kar sakte the.
- **Mazboot players kamzor squads par kharch nahi hone chahiye.** Example 2 me 6 akela ready hai; use 1 ke paas rakhna use barbaad karta hai.
- **End me bache players bas bahar rehte hain.** Statement ise allow karta hai.

### Brute force

Hum kaise jaanein ki upar ki chaal sahi hai, sirf kismat nahi? Pehle ek sahi dheema hal banaate hain.

Sabse saadha idea hai players ko squads aur bache hue me baantne ka har tarika aazmaana. Chhote `n` ke liye ye bitmasks se ho sakta hai: `f[mask]` `mask` ke players se banne wale sabse zyada ready squads hai; `mask` ka sabse neeche wala player ya to bahar rehta hai, ya kisi squad `sub` me jaata hai jisme wo ho, aur wo squad ready hona chahiye. Yahi hamara `brute.py` hai. Ye har bantwaara dekhta hai, to pakka sahi hai, par lagbhag `3^n` kadam leta hai, `n ≤ 10` ke liye theek aur usse aage bekaar.

Ek chaalaak dheema hal 1 tathya use karta hai jo hum neeche saabit karenge: **hamesha ek sabse accha jawab hota hai jisme har squad sorted order me lagaatar players ka block hai.** Us tathya ke saath ek DP chalta hai. Sabse mazboot se sabse kamzor tak sort karo, aur `best[i]` ko sabse mazboot `i` players me sabse zyada ready squads maano:

```
best[0] = 0
for i = 1 to n:
    best[i] = best[i - 1]                       // player i is left out
    for j = 0 to i - 1:                         // last squad = players j+1 .. i
        if (i - j) * s[i] >= x:                 // its weakest is s[i]
            best[i] = max(best[i], best[j] + 1)
print best[n]
```

Ye sahi hai, par 2 loops lagbhag `n^2 / 2` kadam lete hain. `n = 2 · 10^5` par ye **2 · 10^10** kadam hain. Iska hamara C++ version aise 1 test par 8 second se zyada chalta hai, jabki limit 1 second hai.

### Optimal

Example 1 wali chaal, code ki tarah:

```
sort s from strongest to weakest
squads = 0, size = 0
for each skill v in s:
    size = size + 1               // v is the weakest of the current squad
    if size * v >= x:
        squads = squads + 1       // ready: close it
        size = 0                  // the next player starts a new squad
print squads
```

Sort ke liye O(n log n) aur chaal ke liye O(n).

Ise Example 2 par chalaate hain, sorted `6 3 3 1`, `x = 6` ke saath:

- 6: size 1, `1 · 6 = 6 ≥ 6`. Squad 1. size 0.
- 3: size 1, `3 < 6`.
- 3: size 2, `2 · 3 = 6 ≥ 6`. Squad 2. size 0.
- 1: size 1, `1 < 6`. Bahar.

2 squads, aur dono theek `x` par band hue, isiliye comparison `≥` hona chahiye.

Aur Example 3, `x = 3000000000` aur `10^9` ke 3 players ke saath: pehle player ke baad `1 · 10^9 < x`, doosre ke baad `2 · 10^9 < x`, aur teesre ke baad `3 · 10^9 = x`, to 1 squad. Product `3 · 10^9` poori chaal me pehli value hai jo 2147483647 se badi hai, aur theek wahi jawab tay karti hai. Ye aam baat hai: overflow aakhri, sabse bade kadam par chhupa hota hai.

Doosre sire par, agar `x` sabse kamzor skill se zyada nahi, to har player akela squad band karta hai aur jawab `n` hai. Chaal ise bhi sambhaalti hai: `size` kabhi 1 se aage nahi badhta.

**Ye sahi kyun hai?** Hum ise 2 kadmon me saabit karte hain, dono exchange arguments.

**Kadam 1: kisi sabse acche jawab me lagaatar blocks hote hain.** `k` ready squads ka koi bhi set lo. In squads ko unki sabse kam skill se, sabse mazboot se sabse kamzor tak, sort karo: `m[1] ≥ m[2] ≥ ... ≥ m[k]`, sizes `c[1], ..., c[k]` ke saath. Ab squads phenk do aur sab players ki sorted list se unhe dobara banao: pehle `c[1]` players block 1, agle `c[2]` block 2, aur aise hi. Kya block `j` ready hai? Uska size `c[j]` hai, aur uska sabse kamzor player poore me `(c[1] + ... + c[j])`-th sabse mazboot player hai. Purane squads 1 se `j` me har player ki skill kam se kam `m[j]` hai (har squad ke players kam se kam uske apne sabse kamzor jitne hain, aur wo sabse kamzor skills kam se kam `m[j]` hain). To kam se kam `c[1] + ... + c[j]` players ki skill `≥ m[j]` hai, matlab `(c[1] + ... + c[j])`-th sabse mazboot player ki skill `≥ m[j]` hai. To block `j` ki value kam se kam `c[j] · m[j] ≥ x` hai. Wo ready hai. Humne `k` ready squads dobara banaaye, sab lagaatar blocks. To hum sirf block jawab dekh sakte hain.

**Kadam 2: block jawabon me jaldi band karna sabse accha hai.** Maan lo greedy chaal apne squads positions `g[1] < g[2] < ...` par band karti hai (ab tak use hue players ki ginti), aur koi bhi block jawab apne blocks `r[1] < r[2] < ... < r[k]` par band karta hai. Hum induction se har `j` ke liye `g[j] ≤ r[j]` dikhate hain. `j = 1` ke liye: block 1 players 1 se `r[1]` hai (ya `r[1]` par khatam hone wala unka hissa, jo behtar nahi), aur wo ready hai, to `r[1] · s[r[1]] ≥ x`. Greedy pehli position `p` par band karta hai jahan `p · s[p] ≥ x`, to `g[1] ≤ r[1]`. Agle kadam ke liye: agar `g[j - 1] ≤ r[j - 1]`, to block `j` `r[j - 1]` ke baad hai, yaani players `g[j - 1] + 1` se `r[j]` ke andar. Greedy ka ummeedwar squad "players `g[j - 1] + 1` se `r[j]`" block `j` jitna kam se kam bada hai aur uska sabse kamzor player wahi `s[r[j]]` hai, to wo bhi ready hai. Greedy apna `j`-th squad pehli ready position par band karta hai, to `g[j] ≤ r[j]`. Kyunki greedy kabhi peeche nahi, wo kam se kam `k` squads band karta hai.

Kadam 1 ko ek aise chhote case par dekhte hain jahan dobara banaana sach me kuch badalta hai. `x = 4`, skills `5 4 2 2` lo, aur jawab `{5, 2, 2}` (value 6) aur `{4}` (value 4). Sabse kam skill se sort karne par squads pehle `{4}` (sabse kamzor 4, size 1) aur phir `{5, 2, 2}` (sabse kamzor 2, size 3) hain. Dobara banaana pehla 1 player, `{5}`, aur phir agle 3, `{4, 2, 2}`, leta hai: values 5 aur 6, dono ready. Same ginti, ab blocks ki tarah. Dhyaan do ki naye squads purane jaise nahi: 5 bade squad se bahar gaya aur 4 andar aaya. Kadam 1 ye nahi kehta ki har sabse accha jawab blocks ka hai, sirf ye ki har jawab ke liye ek utna hi accha block jawab hai. Hume bas itna chahiye, kyunki hume sirf ginti chahiye.

Milaakar: koi bhi `k` ready squads `k` blocks me badle ja sakte hain (Kadam 1), aur greedy kisi bhi block jawab jitne kam se kam squads banata hai (Kadam 2). To greedy optimal hai.

Ab lalchaane wale galat raaste.

Pehla hai squads ko sabse kamzor player se upar ki taraf banaana. Ye nyaay jaisa lagta hai: "jise sabse zyada madad chahiye usse shuru karo, aur squad ready hone tak jodte raho". Example 2 par, sabse kamzor se sorted, chaal `1`, phir `3`, `3`, `6` leti hai: squad ka sabse kamzor 1 hai, to use 6 players chahiye, aur sirf 4 hain. Ye 0 squads banati hai. **Par ye galat jawab deta hai!** Sahi jawab 2 hai. Kamzor player ne mazboot players ko nigal liya, jo uske bina squads bana sakte the. Seekh: "size guna minimum" niyam me minimum sabse kamzor player tay karta hai, to sabse kamzor players sabse mehenge hain; mazboot players pehle kharch karo, aise squads par jahan wo khud sabse kamzor hon.

Ek milta-julta aadha-sahi idea hai "pehle har `s[i] ≥ x` wale player ko akela squad lo, phir baaki ko kisi tarah group karo". Pehla aadha sahi hai, aur greedy theek yahi karta hai, kyunki aisa player khud squad band kar deta hai. Khatra "kisi tarah" me hai: agar baaki ko sabse kamzor se upar group kiya, to bache players me wahi barbaadi aati hai. Poore greedy ko koi special case nahi chahiye: sabse mazboot se chalte hue `s[i] ≥ x` wala player bas size 1 ka squad band kar deta hai.

Doosra hai product ka type. C++ ya Java me, agar `size` aur skill dono `int` hain, to `size * v` `int` ki tarah banta hai. `size = 3` aur `v = 10^9` ke saath ye `3 · 10^9` hai, 2147483647 se zyada, aur Java me ghoomkar negative number ban jaata hai (C++ me undefined behaviour). Tab check fail hota hai aur ready squad chhoot jaata hai. Example 3 theek yahi case hai. Baad me result ko `long` me rakhne se madad nahi hoti; multiplication se **pehle** kam se kam 1 factor 64-bit hona chahiye. Ye stage ki galti "`(long) a * b` placement" hai.

Teesra hai comparison. "Ready" ka matlab `≥ x` hai. Uski jagah `>` ke saath Example 2 ke squads `{6}` aur `{3, 3}` dono theek 6 tak pahunchte hain aur samay par band nahi hote: chaal players jodti rehti hai, aur ginti ghat jaati hai. Jab niyam "kam se kam" kahe, to `>=` likho.

Chautha hai reset bhoolna. Squad band karne ke baad `size` 0 par wapas aana chahiye. Bina reset ke agla player pehle se band squad ka hissa gina jaata hai, aur chaal bahut zyada baar squads band karti hai.

> **Note:** Greedy ke exchange argument ke aksar 2 hisse hote hain: pehle dikhao ki kisi sabse acche jawab ki shakal saadhi hai (yahan: sorted order me lagaatar blocks), phir dikhao ki greedy us shakal ke kisi jawab se kabhi peeche nahi. Agar sirf 1 hissa kar pao, to bharosa karne se pehle greedy ko kai chhote cases par brute force ke against test karo.

**C++: sabse mazboot se sort, ek baar chalo, 64-bit product.**

```cpp
sort(s.begin(), s.end(), greater<long long>());
long long squads = 0, size = 0;
for (int i = 0; i < n; i++) {
    long long v = s[i];
    size++;
    if (size * v >= x) {
        squads++;
        size = 0;
    }
}
out += to_string(squads) + "\n";
```

`s` ek `vector<long long>` hai aur `size` ek `long long`, to `size * v` 64-bit product hai. `greater<long long>()` sabse bade se sabse chhote tak sort karta hai. Jawabon ko string me jama karke end me ek baar print karna `10^4` tests ke liye output ko tez rakhta hai.

**Java: wahi, objects ki tarah sort karke.**

```java
List<Long> list = new ArrayList<>(n);
for (int i = 0; i < n; i++) list.add(in.nextLong());
list.sort(Collections.reverseOrder());
long squads = 0, size = 0;
for (int i = 0; i < n; i++) {
    long v = list.get(i);
    size++;
    if (size * v >= x) {
        squads++;
        size = 0;
    }
}
out.append(squads).append('\n');
```

`list.sort(Collections.reverseOrder())` objects par merge sort hai, un inputs se surakshit jo primitive arrays par `Arrays.sort` ko dheema karte hain. Hum compare karne se pehle har skill ko primitive `long v` me unbox karte hain, to `Long` objects kabhi `==` se compare nahi hote.

## Code likho

Agar greedy aur uska proof saaf hain, to code chhota hai. Pehle sanity checks:

- Kya skills **sabse mazboot se sabse kamzor** tak sorted hain?
- Kya `size · v` 64 bits me banta hai, multiplication se pehle 64-bit factor ke saath?
- Kya `x` 64-bit number ki tarah padha gaya (ye `10^15` ho sakta hai)?
- Kya comparison `>=` hai?
- Kya har band squad ke baad, aur har test ki shuruaat me bhi, `size` 0 par reset hota hai?
- Kya end ke bache players bas ignore hote hain?

[[code-tabs]]

Sab 5 programs skills ko sabse mazboot se sabse kamzor tak sort karte hain aur `size · skill ≥ x` hote hi squad band karte hain. Python ke integers kabhi overflow nahi hote, to uske product ko dhyaan nahi chahiye, par order ko chahiye: `sorted(..., reverse=True)`. JavaScript `(a, b) => b - a` se sort karta hai; yahan har product zyada se zyada lagbhag `2 · 10^14` hai aur `x` zyada se zyada `10^15`, dono JavaScript number me exact. C `qsort` aur aise comparator se sort karta hai jo ghatte order ke liye -1, 0 ya 1 lautata hai.

## Jaancho aur seekho

Sample 1 par code chalaate hain aur squads ko band hote dekhte hain.

[[visual:squads-dry-run]]

Pehle test me skills `11 9 7 5 2` ban jaati hain. 11 akela squad band karta hai, 9 intezaar karta hai, 7 uske saath doosra squad band karta hai, aur 5 aur 2 kabhi 10 tak nahi pahunchte. Doosre test me `40 30 20` 40, 60 aur 60 dete hain, sab 100 se neeche, to jawab 0 hai.

**Time complexity:** har test me sort ke liye O(n log n), chaal ke liye O(n); sab tests par O(N log N) jahan `N = 2 · 10^5`, lagbhag 4 · 10^6 kadam. Block DP ko lagbhag 2 · 10^10 chahiye.

**Space complexity:** skills ke liye O(n).

Dilchasp observations:

- **"Size guna minimum" niyam minimum ko mehenga hissa banata hai.** Isiliye chaal mazboot se kamzor ki taraf jaati hai.
- **Sorted order me minimum sabse naya player hai.** 1 multiplication squad check karta hai.
- **Fark se ready hona ready se behtar nahi.** To jaldi band karo.
- **Proof me 2 exchange kadam hain.** Pehle har jawab blocks banta hai, phir greedy kisi bhi blocks se aage rehta hai.
- **Ek jaldi wali upari seema kisi bhi jawab ko check karti hai.** Har squad ko kam se kam `ceil(x / max(s))` players chahiye, to zyada se zyada `n / ceil(x / max(s))` squads hain. Agar koi program kabhi isse zyada print kare, to wo galat hai; testing ke waqt ye sasta assertion hai.
- **Dheema DP aur tez greedy usi Kadam 1 ki wajah se sahmat hain.** DP sab block jawab dekhta hai; greedy seedhe sabse accha chunta hai.

Humne kaise test kiya:

- Brute force ne, bitmasks se players ka har bantwaara aazmaakar, `n ≤ 10` wala har test check kiya.
- Kuch mazboot aur kai kamzor players wale tests sabse kamzor player se squads banaana pakadte hain.
- Jin tests me squads theek `x` tak pahunchte hain wo `≥` ki jagah `>` pakadte hain.
- `10^9` ke paas skills, `10^13` ke paas `x` aur hazaaron players ke squads wale tests 2^31 se bahut upar ke products banaate hain aur `int` product pakadte hain.
- 1 file me `10^4` chhote tests wale tests tests ke beech chhoota reset pakadte hain.
- Jin tests me har skill barabar hai wo squads seedhe dikhate hain: har ek me theek `ceil(x / s)` players hain, to jawab `n / ceil(x / s)` hai aur haath se check karna aasaan hai.
- 1 test me `n = 2 · 10^5` wale tests block DP ko kai seconds chalaate hain.

Aam galtiyan:

- Sabse kamzor se sabse mazboot tak sort karna.
- `size * v` ko 2 `int` factors se nikaalna: stage ki galti "`(long) a * b` placement".
- `x` ko `int` me padhna.
- Jahan niyam "kam se kam" kahe wahan `>` use karna.
- Squad band hone ke baad, ya tests ke beech, `size` reset na karna.
- Java me anti-quicksort tests wale judge par primitive array ko `Arrays.sort` se sort karna (stage ki "10 common mistakes" me se ek).
- C ya Java me bade `long` values par ghatte order ka comparator `return b - a` likhna, jo overflow kar sakta hai; compare karo.

Ye greedy, "sort karo, phir har group ko santusht karne ka sabse sasta tarika lo", S4 ke chapter **Greedy basics** me sikhaaya gaya tha (`kabaddi-lineup-most-wins` aur `most-shows-one-hall` jaisi problems me exchange arguments ke saath), aur pehle sort karne ki aadat **Counting sort and sort thinking** se aati hai. S3 me ek rishtedaar `two-seat-boats` hai, jahan groups ka size 2 tay hai aur size-guna-minimum ki jagah weight limit hai.

Interview follow-ups:

- **Agar har squad me theek `c` players hone chahiye?** Tab sabse acche squads `c` ke sabse mazboot blocks hain; sort karo aur upar se `c` ke blocks check karo, aur pehle fail hone wale block par ruko.
- **Agar niyam size guna sabse badi skill hota?** Tab squad ka sabse mazboot player uski value tay karta hai, aur skill `v` ke leader wale squad ko `ceil(x / v)` players chahiye. Helpers koi bhi ho sakte hain, to natural plan hai: sabse mazboot lead karein, sabse kamzor madad karein. Aise greedy par bharosa karne se pehle use brute force ke against check karo; upar ka proof wahan nahi chalta.
- **Agar squads bhi print karne hon?** Sorted order me har squad ki shuruaati position yaad rakho aur har block ke players print karo; jawab unique nahi, par koi bhi greedy blocks valid hain.
- **Agar players ek-ek karke aayein aur har aagman ke baad jawab dena ho?** Skills ko balanced ordered structure me rakho; har aagman ke baad poori chaal dobara O(n) hai, to tum sirf prabhavit squads update karne ka tarika dhoondhoge.

**Revision card:** Skills ko sabse mazboot se sabse kamzor tak sort karo; har player par `size++`; agar `size · s ≥ x` (64-bit), ek squad gino aur `size = 0` reset karo; bache hue chhod do; O(n log n); proof: har jawab lagaatar blocks banta hai, aur greedy kabhi peeche nahi.

**Jab group ko uske size guna sabse kamzor sadasya se aanka jaaye, to sabse mazboot se neeche chalo: sabse naya sadasya hamesha sabse kamzor hai, to har group ready hote hi band karo aur baaki agle ke liye bachao.**
