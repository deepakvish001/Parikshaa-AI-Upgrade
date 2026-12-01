## Samasya

**Ek `n` by `m` camp (`10^9` by `10^9` tak) ko top-left tent se shuru hone wale clockwise spiral me 1, 2, 3, ... number diye gaye hain. `q` sawaalon ke jawab do: ek row `r` aur ek column `c` ke liye, us tent ka number print karo.**

```
Input:
3 4 4
1 1
2 3
3 2
2 1

Output:
1
12
8
10
```

Camp ye hai:

```
1  2  3  4
10 11 12 5
9  8  7  6
```

Bahar wali ring me 1 se 10 hain, isliye uski bottom row par `(3, 2)` 8 hai aur uski left side par `(2, 1)` 10 hai. Andar jo bacha wo akeli row `11 12` hai, isliye `(2, 3)` 12 hai.

## Samasya samjho

Turant code par mat koodo. Agar camp chhota hota, to hum use theek waise bhar sakte the jaise lesson ka spiral walk karta hai, 4 boundaries `top`, `bottom`, `left` aur `right` ke saath, aur phir jawab padh lete. Par `n` aur `m` `10^9` tak jaate hain, isliye camp me `10^18` tak tents hain. Hum unhe store nahi kar sakte, aur unke paas se guzar bhi nahi sakte. **Hume ek formula chahiye: `(r, c)` se seedha uske number tak.**

Spiral ka ek structure hai jo ise mumkin banata hai. Wo ek baar bahar wale border ke chaaron taraf jaata hai, phir jo bacha uske border ke chaaron taraf, aur aise hi aage, pyaaz chheelne jaisa. Bahar wale border ko **ring 0** kaho, agle ko **ring 1**, aur aise hi aage. Ye raha 5 by 6 ka camp, pehle uske numbers ke saath aur phir har tent ki ring ke saath:

```
1  2  3  4  5  6
18 19 20 21 22 7
17 28 29 30 23 8
16 27 26 25 24 9
15 14 13 12 11 10
```

| ring | c=1 | c=2 | c=3 | c=4 | c=5 | c=6 |
|---|---|---|---|---|---|---|
| r=1 | 0 | 0 | 0 | 0 | 0 | 0 |
| r=2 | 0 | 1 | 1 | 1 | 1 | 0 |
| r=3 | 0 | 1 | 2 | 2 | 1 | 0 |
| r=4 | 0 | 1 | 1 | 1 | 1 | 0 |
| r=5 | 0 | 0 | 0 | 0 | 0 | 0 |

Ring 0 me 1 se 18 hain, ring 1 me 19 se 28, aur ring 2, 2 tents ki akeli row, me 29 aur 30. **Har ring agli ring shuru hone se pehle poori number ho jaati hai.** To ek tent ka number hai "uske bahar ki rings par kitne tents hain" plus "wo apni ring par kitna aage hai", plus 1.

> **Note:** Tent ki ring bas camp ke sabse paas wale kinaare se uski doori hai. Upar wala tent `(3, 3)` top edge se 2 rows neeche hai, bottom edge se 2 rows upar, left edge se 2 columns aur right edge se 3, isliye wo ring `min(2, 2, 2, 3) = 2` par hai.

Solution ka shape, use jaanne se pehle hi:

```
read n, m, q -> for each (r, c): ring d -> tents before ring d -> offset on ring d -> print the sum + 1
```

### Input ke baare me sawaal

- Camp kitna bada hai? **`10^9` rows aur `10^9` columns tak.** Dono me se koi bhi 1 bhi ho sakta hai.
- Kitne sawaal? **`3 · 10^4` tak.** Har ek asli tent hai: `1 ≤ r ≤ n` aur `1 ≤ c ≤ m`.
- Kya ek hi tent do baar poochha ja sakta hai? **Haan.** Har copy ko apni line milti hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **`n · m = 10^18` tak.** Ek `int` sirf `2,147,483,647` tak rakhta hai, lagbhag `2 · 10^9`. Signed 64-bit integer lagbhag `9.2 · 10^18` tak rakhta hai, isliye **har jawab aur formula ka har step 64-bit hona chahiye:** C++ me `long long`, Java me `long`. Bahar wali ring par ek akela offset bhi, lagbhag `4 · 10^9` tak, `int` me nahi aata.
- Kya har sawaal ka 1 jawab hai? **Haan,** har tent ka theek 1 number hai.

Ab hum kaam jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ke jawab haath se dete hain.

**Example 1:** Sample 1, 3 by 4 ka camp, sawaal `(1, 1), (2, 3), (3, 2), (2, 1)` → `1, 12, 8, 10`.

**Kyun ye example?** Isme ring 0 ki 3 alag sides (top, bottom aur left) par ek-ek tent hai, aur ek andar wali ring jo akeli row hai. Jo formula maanta hai ki har ring ki 4 asli sides hain, wo aisi ring par fail hota hai.

**Example 2:** 5 by 3 ka camp, sawaal `(3, 2), (4, 2), (2, 2), (5, 1)` → `14, 15, 13, 9`.

```
1  2  3
12 13 4
11 14 5
10 15 6
9  8  7
```

**Kyun ye example?** Yahan ring 1 3 tents ka akela column hai, upar se neeche 13, 14, 15. Uske tents ek saath ring ke left edge par bhi hain aur right edge par bhi, aur theek yahi jagah hai jahan 4 cases ka order maayne rakhta hai.

**Example 3:** `10^9` by `10^9` ka camp, sawaal `(1, 1)`, `(10^9, 1)`, `(500000000, 500000000)`, `(500000001, 500000000)` → `1`, `2999999998`, `999999999999999997`, `1000000000000000000`.

**Kyun ye example?** Ye sabse bada camp hai. Jawab `2^31 - 1` paar karke `10^18` tak pahunchte hain, isliye raaste me koi bhi `int` unhe tod deta hai. Even square ka centre 2 by 2 tents ki ring hai, aur poore spiral ka aakhri tent, `10^18`, uska bottom-left tent hai.

**Example 4:** 1 by 5 ka camp, koi bhi sawaal `(1, c)` → `c`.

**Kyun ye example?** 1 row me spiral bas wahi row hai, left se right. Poora camp height 1 ki ek hi ring hai, "akeli row wali ring" ka sabse chhota roop.

Chalo pehle sawaal se shuru karte hain aur Example 1 ke jawab haath se dete hain.

- `(1, 1)`: 4 edges se dooriyan `0, 0, 2, 3` hain, isliye ring 0 hai. Ring 0 se pehle koi tent nahi aata. Tent top side ka pehla hai, offset 0. Number `0 + 0 + 1 = 1`.
- `(2, 3)`: dooriyan `1, 2, 1, 1`, ring 1. Ring 0 me `4 + 2 + 3 + 1 = 10` tents hain (top row 4, right column 2 aur, bottom row 3 aur, left column 1 aur), isliye ring 1 11 se shuru hoti hai. Ring 1 1 row by 2 columns hai; `(2, 3)` uska doosra tent hai, offset 1. Number `10 + 1 + 1 = 12`.
- `(3, 2)`: ring 0. Ring 0 par chalo: top side ke offsets 0 se 3 hain, right side ke 4 aur 5, phir bottom row right se: `(3, 4)` 5 hai, `(3, 3)` 6 hai, `(3, 2)` 7 hai. Number `0 + 7 + 1 = 8`.
- `(2, 1)`: ring 0, left side par upar jaate hue. Bottom row `(3, 1)` par offset 8 ke saath khatam hoti hai, uske baad `(2, 1)` ka offset 9 hai. Number 10.

Observations:

- **Ring ek doori hai.** `d = min(r - 1, c - 1, n - r, m - c)`: upar ki rows, left ke columns, neeche ki rows, right ke columns.
- **Ring `d` ek chhota camp hai.** Ye rows `d + 1` se `n - d` aur columns `d + 1` se `m - d` tak phaili hai: `h = n - 2d` rows aur `w = m - 2d` columns.
- **Ring `d` se pehle ke tents ek frame hain.** Wo poora camp hain minus `h` by `w` tents ka andar wala block: `n · m - (n - 2d)(m - 2d)`.
- **Offset ko 4 cases chahiye,** ring ki har side ka ek, aur har ek `h`, `w` aur ring ke andar ki position me ek chhota formula hai.

**Pehle ek galat mod.** Ring 0 me `2n + 2m - 4` tents hain (`m` ki 2 rows, `n` ke 2 columns, minus 4 kone jo do baar gine gaye). Ye kehna lubhaata hai ki "`d` rings, har ek me `2(n + m) - 4` tents" aur ring `d` se pehle ki ginti ke liye `d · (2(n + m) - 4)` use karna. 7 by 7 ke camp par centre `(4, 4)` ring 3 par hai, aur ye usse pehle `3 · 24 = 72` tents deta hai, yaani jawab 73. **Par ye galat jawab deta hai!** Camp me sirf 49 tents hain, aur centre aakhri hai, 49. Har ring apne bahar wali ring se 2 rows aur 2 columns chhoti hai, isliye usme 8 tents kam hain: 24, 16, 8, aur sahi ginti `24 + 16 + 8 = 48` hai. Ring 1 ke liye formula kismat se sahi hai, kyunki usse pehle sirf ring 0 aati hai. **Seekh: jab rings jodo, to ring `k` ka size `k` ke saath likho, `2(n - 2k) + 2(m - 2k) - 4`, jodne se pehle.**

**Ek doosra galat mod.** Koi 4 sides ko top, left, bottom, right ke order me likhta hai, aise tests ke saath: `rr == 1`, phir `cc == 1`, phir `rr == h`, warna right. Normal ring par ye chalta hai: har kona jin do sides ko chhuta hai dono se same offset paata hai. Example 2 par `(3, 2)` ring 1 par hai, jo 3 lambi aur 1 chaudi hai. Ring ke andar wo `rr = 2, cc = 1` par hai. Test `cc == 1` chal jaata hai, aur left-side formula neeche se upar ginta hai: offset `2(w - 1) + (h - 1) + (h - rr) = 0 + 2 + 1 = 3`, number `12 + 3 + 1 = 16`. **Par ye galat jawab deta hai!** Jawab 14 hai. 1 column chaudi ring par left side aur right side ek hi column hain, aur spiral us par neeche jaata hai, upar nahi. **Seekh: 1 tent chaudi ya 1 tent lambi ring par 2 sides same tents par padti hain. Checks ko usi order me rakho jisme spiral chalta hai: top, right, bottom, left.**

### Brute force

Sabse seedha tareeka spiral ko follow karta hai: har sawaal ke liye 4 boundaries ke saath spiral par chalo aur `(r, c)` tak pahunchne tak tents gino.

```
for each question (r, c):
    top = 1, bottom = n, left = 1, right = m, num = 0
    repeat:
        walk the top row from left to right: num += 1 at each tent, stop at (r, c)
        top += 1
        walk the right column from top to bottom ... right -= 1
        if top <= bottom: walk the bottom row from right to left ... bottom -= 1
        if left <= right: walk the left column from bottom to top ... left += 1
    print num
```

Ye saaf taur par sahi hai: ye numbering ki definition hi hai, tent-ba-tent. Checks `top <= bottom` aur `left <= right` walk ko pehle se use ho chuki row ya column par wapas jaane se rokte hain, aur isi se akeli-row aur akele-column wali rings sahi aati hain.

Ye kitna slow hai? Number `k` wale tent ke sawaal me lagbhag `k` steps lagte hain. 10^4 by 10^4 ke camp me ek random tent ka number average lagbhag `5 · 10^7` hai, aur `3 · 10^4` tak sawaal hain: lagbhag `1.5 · 10^12` steps. 10^9 by 10^9 ke camp me centre ke paas ka ek hi sawaal `10^18` steps leta hai. Hamara C++ version har bade test par 1 second ki limit ke saamne 10 seconds se zyada chalta hai.

**Ek samajhdaar walk, phir bhi bahut slow.** Tent-ba-tent chalne ki jagah poori rings chhod do: jab tak `(r, c)` abhi wali ring par nahi hai, ring ka size jodo aur 4 boundaries andar khiskao. Ye har sawaal ke liye O(d) hai, `10^9` by `10^9` camp me zyada se zyada `5 · 10^8` rings. `3 · 10^4` sawaalon se guna karke ye phir bhi lagbhag `10^13` steps hai. Rings ko ek saath chhodna padega.

Barbaadi kahan hai? Walk tents ko ek-ek karke ginta hai jabki unki ginti ka formula hai. Tent ki ring ek doori hai, ring se pehle ke tents jaane-pehchaane size ka frame banate hain, aur ring par position kuch subtractions hain. Kuch bhi chalne ki zaroorat nahi.

### Optimal

3 steps formulas se karo.

**Step 1: ring.** `d = min(r - 1, c - 1, n - r, m - c)`.

**Step 2: ring `d` se pehle ke tents.** Rings 0 se `d - 1` milkar camp hain minus andar wala `(n - 2d)` by `(m - 2d)` block:

```
before = n·m - (n - 2d)(m - 2d) = 2d(n + m) - 4d²
```

Dono roop barabar hain (product ko khol kar dekho). Hum rings jod kar bhi jaanch sakte hain: ring `k` me `2(n - 2k) + 2(m - 2k) - 4 = 2(n + m) - 4 - 8k` tents hain, aur `k = 0` se `d - 1` tak jodne par `d(2(n + m) - 4) - 8 · d(d - 1)/2 = 2d(n + m) - 4d²` milta hai. 5 by 6 ke camp par ring 1 ke liye `before` `2 · 11 - 4 = 18` hai aur ring 2 ke liye `4 · 11 - 16 = 28`, tasveer se match karta hua: ring 1 19 se shuru hoti hai aur ring 2 29 se.

**Step 3: ring `d` par offset.** `h = n - 2d`, `w = m - 2d` lo, aur `rr = r - d`, `cc = c - d` ko ring ke andar ki position maano, 1 se gini hui. 4 sides par spiral ke order me chalo:

- **Top side** (`rr == 1`), left se right: `off = cc - 1`.
- **Right side** (`cc == w`), upar se neeche: `off = (w - 1) + (rr - 1)`.
- **Bottom side** (`rr == h`), right se left: `off = (w - 1) + (h - 1) + (w - cc)`.
- **Left side** (baaki sab), neeche se upar: `off = 2(w - 1) + (h - 1) + (h - rr)`.

Jawab hai `before + off + 1`.

Chalo Example 2 chalate hain, 5 by 3 ke camp me `(3, 2)`. `d = min(2, 1, 2, 1) = 1`. `before = 2 · 1 · 8 - 4 = 12`. Ring `h = 3` by `w = 1` hai, aur `rr = 2`, `cc = 1`. Top side nahi. `cc == w`, isliye right side: `off = 0 + 1 = 1`. Number `12 + 1 + 1 = 14`. Sahi, kyunki right side pehle aayi.

Aur sabse bada, `10^9` camp me `(500000001, 500000000)`: `d = min(500000000, 499999999, 499999999, 500000000) = 499999999`. `before = 4d(10^9 - d) = 4 · 499999999 · 500000001 = 10^18 - 4`. Ring 2 by 2 hai, `rr = 2`, `cc = 1`: top nahi, right side nahi (`w = 2`), par bottom side: `off = 1 + 1 + 1 = 3`. Number `10^18 - 4 + 3 + 1 = 10^18`.

> **Note:** Kya kone sahmat hain? Top-right kona `(1, w)` top side par `off = w - 1` ke saath hai aur right side par `off = (w - 1) + 0` ke saath: same. Bottom-right kona right aur bottom dono formulas se `(w - 1) + (h - 1)` paata hai, aur bottom-left kona bottom aur left dono formulas se `2(w - 1) + (h - 1)`. Sirf top-left kona `(1, 1)` top side hi hona chahiye, kyunki left formula 0 ki jagah poori ring ki lambai deta. To konon par order azaad hai, bas top left se pehle aana chahiye.

**C++.**

```cpp
long long d = min({r - 1, c - 1, n - r, m - c});
long long before = 2 * d * (n + m) - 4 * d * d;
long long h = n - 2 * d, w = m - 2 * d;
long long rr = r - d, cc = c - d;
long long off;
if (rr == 1) off = cc - 1;
else if (cc == w) off = (w - 1) + (rr - 1);
else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);
else off = 2 * (w - 1) + (h - 1) + (h - rr);
long long ans = before + off + 1;
```

`n`, `m`, `r` aur `c` `long long` ki tarah padhe jaate hain, isliye har product 64 bits me hota hai. Braces ke saath `min({...})` ek list ka minimum leta hai. Sabse bada beech ka value `2 · d · (n + m)` hai, lagbhag `2 · 10^18`, jo phir bhi `9.2 · 10^18` ke neeche aata hai.

**Java.**

```java
long d = Math.min(Math.min(r - 1, c - 1), Math.min(n - r, m - c));
long before = 2 * d * (n + m) - 4 * d * d;
long h = n - 2 * d, w = m - 2 * d;
long rr = r - d, cc = c - d;
long off;
if (rr == 1) off = cc - 1;
else if (cc == w) off = (w - 1) + (rr - 1);
else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);
else off = 2 * (w - 1) + (h - 1) + (h - rr);
long ans = before + off + 1;
```

Java me `long before = 2 * d * (n + m)` sirf isliye safe hai kyunki `d`, `n` aur `m` pehle se `long` hain. Agar wo `int` hote, to right side `int` me compute hoti aur pehle hi wrap ho jaati, aur sirf galat result `long` me badha diya jaata. Offset ke saath bhi yahi hota hai: `n = m = 10^9` ke saath tent `(10^9, 1)` ka offset `3 · 10^9 - 3` hai, aur `int` wala version `2999999998` ki jagah `-1294967298` print karta hai. Kuch crash nahi hota, aur koi warning nahi aati.

**Ye sahi kyun hai?** Spiral ring 0 ko poora number karta hai, phir ring 1 ko, aur aise hi aage, kyunki har poore chakkar ke baad 4 boundaries me se har ek 1 andar khisak chuki hoti hai. To `(r, c)` se pehle number hue tents hain rings 0 se `d - 1` ke saare tents, jo frame `n · m - h · w` hai, plus ring `d` ke wo tents jo uske chakkar me `(r, c)` se pehle aate hain. Ring `d` par `h` by `w` camp ke border ki tarah chala jaata hai: top row left se right (`w` tents), phir right column neeche (`h - 1` aur), phir bottom row right se left (`w - 1` aur, agar `h > 1`), phir left column upar (`h - 2` aur, agar `w > 1`). 4 formulas us walk par `(r, c)` se pehle ke tents theek gin lete hain. Jab `h = 1` ho to har tent top test pass karta hai, aur jab `w = 1` ho to pehle ke neeche wala har tent right-side test pass karta hai, isliye bottom aur left formulas, jo asli bottom row aur asli left column maante hain, un rings par kabhi use nahi hote.

**Complexity boxes.** Walk har sawaal ke liye O(n · m) hai. Kya hum har sawaal par O(1) se tez ho sakte hain? Nahi: kam se kam sawaal padhna aur jawab print karna to padega. Formula har sawaal ke liye O(1) deta hai, yaani kul O(q), aur ye camp ke size par bilkul nirbhar nahi.

## Code likho

Formula 10 lines ka hai. Pehle sanity checks:

- Kya `d` saari 4 dooriyon `r - 1, c - 1, n - r, m - c` ka minimum hai, 1-based `r` aur `c` ke saath?
- Kya `before` `n + m` ke saath compute hota hai, `n · m` ke saath nahi, aur `- 4d²` ke saath?
- Kya `h` aur `w` ring `d` ka size hain, `n - 2d` aur `m - 2d`, poore camp ka nahi?
- Kya `rr` aur `cc` ring ke andar 1-based hain, `r - d` aur `c - d`?
- Kya checks ka order top, right, bottom, left hai?
- Kya har variable 64-bit hai, `n`, `m`, `r`, `c` bhi jab wo padhe jaate hain?
- Kya jawab `before + off + 1` hai, `+ 1` isliye kyunki numbering 1 se shuru hoti hai?

**Input size ke baare me.** `10^9` tak ke 2 numbers wale `3 · 10^4` sawaal lagbhag 660 KB input hain. Ye `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` wale C++ ke liye chhota hai, aur `In` class wale Java ke liye bhi; Java `n`, `m`, `r`, `c` ko `nextLong()` se padhta hai. Output 19 digits tak ki `3 · 10^4` tak lines hai, 1 string me jamaa.

**Brute force ke against test karo.** Formula me 4 cases aur 2 tarah ki patli rings hain, isliye stress test kitni bhi der ghoorne se zyada keemti hai. 1 se 30 tak `n` aur `m` wale har camp ko spiral walk se bharo, phir formula se har ek tent ke baare me poochho aur compare karo. Ye har shape ki har ring jaanchta hai, height 1 aur width 1 ki saari rings samet. Ye "left before right" order ko pehle aise camp par pakadta hai jisme `m` odd ho aur `n ≥ m + 2`, aur "same ring size" ginti ko ring 2 ya usse gehri ring wale pehle camp par. Ye `int` overflow nahi pakad sakta; uske liye hidden tests `10^9` by `10^9` ke camps use karte hain.

[[code-tabs]]

C++ aur Java code line by line match karte hain: `n`, `m`, `q` padho, phir har sawaal ke liye `d`, `before`, `h`, `w`, `rr`, `cc`, offset aur jawab nikaalo. Python ke integers kabhi overflow nahi hote, isliye uska version wahi formula hai bina type ki chinta ke. C version `long long` aur `%lld` use karta hai. JavaScript ka `Number` poore numbers ko sirf lagbhag `9 · 10^15` tak theek rakhta hai, hamare `10^18` se neeche, isliye JavaScript version saara hisaab `BigInt` se karta hai (`n` suffix: `2n * d * (n + m)`).

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har sawaal ke liye hum ring aur usse pehle ke tents dekhte hain, phir ring ka size, offset aur jawab.

[[visual:spiral-tent-dry-run]]

Jawab hain `0 + 0 + 1 = 1`, `10 + 1 + 1 = 12`, `0 + 7 + 1 = 8` aur `0 + 9 + 1 = 10`.

**Time complexity:** har sawaal ke liye O(1), kul O(q), camp ka size kuch bhi ho. `3 · 10^4` sawaalon ke liye ye kuch lakh seedhe operations hain; walk ko ek hi sawaal ke liye `10^18` tak steps chahiye.

**Space complexity:** output ke alawa O(1). Camp ke baare me kuch bhi store nahi hota.

Dilchasp observations:

- **Spiral rings ka dher hai.** Har ring ek chhote camp ka border hai, aur rings ek ke baad ek number hoti hain. Isse "main spiral me kahan hoon" ban jaata hai "kaunsi ring, phir ring par kahan".
- **Ring index border tak ki doori hai.** `min(r - 1, c - 1, n - r, m - c)` wahi idea hai jo "is tent ke bahar aane se pehle kitni parten chheelni padengi".
- **Frame ginna fark ki tarah aasaan hai.** `n · m - (n - 2d)(m - 2d)` ko koi jod nahi chahiye, aur tasveer par jaanchna aasaan hai.
- **Patli rings edge case hain.** Jab sabse andar wali ring akeli row ya akela column ho, to uski 2 "sides" same tents hain. Checks ka order tay karta hai ki unhe kaunsa formula milega.
- **Bade boards ko har jagah 64 bits chahiye.** Sirf jawab ko nahi: bahar wali ring par ek offset, ya product `2d(n + m)`, jawab ke `10^18` tak pahunchne se bahut pehle `2^31 - 1` paar kar leta hai.

Humne kaise test kiya:

- Camp bharne wale brute force ne har chhota test jaancha, aur 1 by 7, 7 by 1, 2 by 2, 5 by 5, 6 by 6, 7 by 3, 3 by 7, 4 by 9 aur 9 by 4 jaise camps ka har tent.
- Odd columns aur columns se zyada rows wale camps, jinke beech ke column ke baare me poochha jaata hai, akele-column rings par "left before right" order ko pakadte hain.
- Gehri rings ke konon ke sawaal "same ring size" ginti ko pakadte hain.
- Centre ke paas sawaalon wale `10^9` by `10^9` ke camps jawabon ko lagbhag `10^18` tak le jaate hain aur formula me kahin bhi `int` ko pakadte hain.
- `3 · 10^4` sawaalon wale `10^4` by `10^4`, `5000` by `5000` aur `2000` by `3000` ke camps tent-ba-tent walk ko pakadte hain.

Aam galtiyan:

- Har bahar wali ring ko ring 0 jitna lamba ginna.
- Right side se pehle left side, ya top side se pehle bottom side jaanchna, jisse patli rings ko galat formula milta hai.
- `n`, `m`, `d` ya products ke liye `int` use karna, jisse ek offset ya `2d(n + m)` wrap ho jaata hai.
- `+ 1` bhoolna (numbers 1 se shuru hote hain, offsets 0 se), ya ring ke andar 0-based aur 1-based positions milaana.
- Ring ki jagah poore camp ke `h` aur `w` use karna.

Is chapter ki related problems: `spiral-kth-cell` (ulta sawaal: number diya hai, kis tent ka hai), `layer-sums-rings` (wahi rings, unke numbers jodna) aur `diagonal-sort-matrix` (ek aur grid jo independent lines me bantta hai, wahan `i - j` se naam wale diagonals).

Interview follow-ups:

- **Agar sawaal ulta ho: number `k` kis tent par hai?** `before(d) < k ≤ before(d + 1)` hal karke ring dhoondo (`d` par binary search, ya quadratic formula), phir offset `k - before(d) - 1` se 4 cases ko ulta chalo.
- **Agar spiral anticlockwise ho, pehle column 1 par neeche?** Camp ko mirror karo: rows aur columns ki bhoomika badlo. `n` by `m` camp ka anticlockwise spiral `m` by `n` transposed camp ka clockwise spiral hai, isliye `m` by `n` camp me `(c, r)` ke baare me poochho.
- **Agar spiral centre se shuru hokar bahar jaaye?** Tab bahar wali rings aakhri me aati hain. Agar bahar jaane wala spiral theek andar jaane wala spiral ulta chalna ho, to number `n · m + 1` minus andar wala number hai. Har side ki disha pehle ek chhote camp par jaancho.
- **Agar bahut se sawaal same ring ke baare me hon?** Formula pehle se O(1) hai; caching madad nahi karegi. Par agar poori ring print karni ho, to use 4 boundaries ke saath ek baar chalo.
- **Agar `n · m` `9.2 · 10^18` se zyada ho sake?** Tab 64 bits bhi kaafi nahi: C++ me 128-bit integers (`__int128`), Java me `BigInteger`, ya jawab ek prime ke modulo me maango.

**Revision card:** `d = min(r - 1, c - 1, n - r, m - c)`; `before = 2d(n + m) - 4d²` (frame `n · m - (n - 2d)(m - 2d)`); ring `h = n - 2d` by `w = m - 2d`, `rr = r - d`, `cc = c - d`; top, right, bottom, left jaancho; jawab `before + off + 1`; har jagah 64-bit; har sawaal O(1).

**Jab board chalne ke liye bahut bada ho, uski parten dhoondo: poori parton ko formula se gino, aur sirf us ek part ke andar ke kuch cases par chalo jisme tumhara cell hai.**
