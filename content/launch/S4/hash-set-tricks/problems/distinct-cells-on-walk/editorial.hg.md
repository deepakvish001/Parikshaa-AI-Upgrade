## Samasya

**Ek walk chauraahe `(0, 0)` se shuru hoti hai aur `n` kadam chalti hai, har kadam `U`, `D`, `L` ya `R`, jo 1 chauraaha upar, neeche, left ya right le jaata hai. Gino ki walk kitne alag chauraahon par khadi hui, shuruaat ko milaakar.**

```
Input:
8
RULDRRUL

Output:
6
```

Walk `(0, 0) → (1, 0) → (1, 1) → (0, 1) → (0, 0) → (1, 0) → (2, 0) → (2, 1) → (1, 1)` jaati hai. Ye 9 positions hain, par `(0, 0)`, `(1, 0)` aur `(1, 1)` har ek do baar aate hain. Alag chauraahe `(0, 0)`, `(1, 0)`, `(1, 1)`, `(0, 1)`, `(2, 0)` aur `(2, 1)` hain: kul 6.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum gin kya rahe hain.

Walk **positions** ki ek list hai: shuruaat, phir har kadam ke baad 1 nayi position. To kul `n + 1` positions hain. Hume us list me **alag** positions ki ginti chahiye.

Zaroori details:

- **Shuruaat ginti hai.** `(0, 0)` kisi bhi kadam se pehle visit hota hai. Ye jawab me hai, chahe walk kabhi waapas na aaye.
- **Kadam hamesha hilata hai.** "Ruko" wala koi letter nahi, to kadam ke baad ki position kabhi usse theek pehle wali jaisi nahi hoti. Par kisi purani position jaisi ho sakti hai.
- **Position 2 numbers hai.** `(1, 0)` aur `(0, 1)` alag chauraahe hain. Position yaad rakhne ke liye jo bhi use karein, use dono numbers alag rakhne chahiye.
- **Coordinates negative ho sakte hain.** Shuruaat se `L` `(-1, 0)` deta hai.

Method jaanne se pehle program ka dhaancha:

```
read n and s -> walk from (0, 0), remembering every position -> print how many different positions there were
```

To poori samasya ye hai: **2D points ka set kaise yaad rakhein, aur "kya main yahan pehle aaya hoon?" tez kaise poochhein?**

> **Note:** Jab jawab "kitni alag cheezein" ho, to neeche ka sawaal hamesha "kya ye cheez nayi hai?" hota hai. Pehle cheez ka naam rakho. Yahan wo ek pair `(x, y)` hai, ek akela number nahi, aur yahi ek baat code ka har faisla chalaati hai.

### Input ke baare me sawaal

- Route kitna lamba? **1 se 2 · 10^5 letters tak.**
- Kaunse letters? **Sirf `U`, `D`, `L` aur `R`.**
- Walk kitni door ja sakti hai? **Har disha me shuruaat se zyada se zyada `n` chauraahe,** to `-2 · 10^5 ≤ x, y ≤ 2 · 10^5`.
- Kya purane chauraahon par waapas aa sakti hai? **Haan, jitni baar chahe.**

### Output ke baare me sawaal

- Kya print karna hai? **Ek integer, alag chauraahon ki ginti.**
- Sabse chhota jawab? **2.** Shuruaat aur pehle kadam ke baad ka cell hamesha alag hain. Walk `LRLRLR` ise 2 par rakhti hai.
- Sabse bada jawab? **`n + 1`,** jab har kadam naye chauraahe par pade, jaise seedhi line me.

Sawaal chhote hain, par sizes tay karte hain. Size me 2 · 10^5 tak ke coordinates, positive ya negative, hi seedhe grid array ko bura idea banaate hain, jaise hum dekhenge.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `RULDRRUL` → `6`.

**Kyun ye example?** Walk ek chhota square banaati hai, shuruaat par waapas aati hai, aur phir `(1, 0)` aur `(1, 1)` par apna raasta dobara kaatti hai. Isme naye cells aur dohraav dono hain, aur ye kaagaz par banaane laayak chhoti hai.

**Example 2:** `UUUU` → `5`.

**Kyun ye example?** Har kadam naya hai: `(0, 1)`, `(0, 2)`, `(0, 3)`, `(0, 4)`. Jawab `n + 1` hai, aur `+ 1` shuruaat hai. Jo program shuruaat bhoolta hai wo 4 print karta hai.

**Example 3:** `LRLRLR` → `2`.

**Kyun ye example?** Walk sirf `(0, 0)` aur `(-1, 0)` ke beech uchhalti hai. 7 positions, 2 alag. Isme negative coordinate bhi hai.

Chalo Example 1 par index 0 se shuru karte hain, har position likhte hain aur poochhte hain "pehle dekha?":

- shuruaat: `(0, 0)`, naya. Dekhe: 1.
- `R`: `(1, 0)`, naya. Dekhe: 2.
- `U`: `(1, 1)`, naya. Dekhe: 3.
- `L`: `(0, 1)`, naya. Dekhe: 4.
- `D`: `(0, 0)`, **pehle dekha**. Abhi bhi 4.
- `R`: `(1, 0)`, **pehle dekha**. Abhi bhi 4.
- `R`: `(2, 0)`, naya. Dekhe: 5.
- `U`: `(2, 1)`, naya. Dekhe: 6.
- `L`: `(1, 1)`, **pehle dekha**. Abhi bhi 6.

Jawab 6 hai.

Observations:

- **Har kadam 1 coordinate ko 1 se badalta hai.** `x` aur `y` rakhna aur unhe update karna hi poora chalna hai.
- **Mushkil hissa sirf "pehle dekha?" hai.** Ye `n` baar poochha jaata hai, to tez hona chahiye.
- **Jo cheez yaad rakhni hai wo pair hai.** Hume aisa set chahiye jiske elements pairs hon, ya pair ko bina jaankari khoye 1 number me badalne ka tareeka.
- **Shuruaat pehle kadam se pehle set me jaati hai.**

### Brute force

Seedha tareeka visit hui positions ki ek **list** rakhta hai. Har nayi position ke liye list scan karo; agar wahan nahi hai, to jod do.

```
visited = [(0, 0)]
x = 0, y = 0
for each letter c in s:
    move (x, y) by c
    if (x, y) is not in visited:      // scans the whole list
        append (x, y) to visited
print length of visited
```

Ye saaf sahi hai: list har alag position ko theek ek baar rakhti hai, kyunki hum sirf wahi jodte hain jo abhi nahi hai.

Kitna dheema? Scan list ki length tak ka kharcha hai, jo `n + 1` tak badh sakti hai. Seedhi walk par har position nayi hai, to scans `1 + 2 + ... + n` lete hain, lagbhag `n^2 / 2`. `n = 2 · 10^5` ke liye ye pairs ke **2 · 10^10 comparisons** hain. Bahut dheema. Hamara `brute.py` thodi samajhdaar trick use karta hai: saari `n + 1` positions likh lo, sort karo, aur wo positions gino jo pichhli se alag hain. Ye O(n log n) hai aur checker ke liye kaafi hai.

Ek aur "seedha" fix 2D boolean array hai, `visited[x][y]`. Coordinates -2 · 10^5 se 2 · 10^5 tak chalte hain, to unhe 2 · 10^5 se shift karna padega aur lagbhag `400001 × 400001` ka grid chahiye, yaani 1.6 · 10^11 boxes. **1 bit per box par bhi ye 20 GB hai.** Grid sirf chhoti walk me kaam karta hai.

### Optimal

Hume pairs ka hash set chahiye. Do standard tareeke hain.

**Tareeka 1: pairs ka set.** C++ me `set<pair<int, int>>` seedha kaam karta hai, par wo balanced tree hai, to har lookup O(log n) hai. `unordered_set<pair<int, int>>` apna hash likhe bina compile nahi hota. Java me `record Point(int x, int y)` ko sahi `equals` aur `hashCode` muft milte hain, to `HashSet<Point>` kaam karta hai. Python me tuple `(x, y)` seedha `set` me ja sakta hai.

**Tareeka 2: pair ko 1 number me pack karo.** Hamare C++ aur Java programs yahi karte hain. Dono coordinates ko shift karo taaki kabhi negative na hon: `X = x + OFF` aur `Y = y + OFF`, `OFF = 200000` ke saath. Ab `0 ≤ X, Y ≤ 400000`. Phir use karo

```
key = X * M + Y        with M = 400001
```

Ye safe kyun hai? Ise base `M` me pair likhna samjho: `X` "dahaai ka ank" hai aur `Y` "ikaai ka ank". Kyunki `Y < M`, ikaai ka ank kabhi dahaai me nahi chhalakta. To 2 alag pairs ko hamesha 2 alag keys milti hain, aur pair waapas `X = key / M`, `Y = key % M` se mil sakta hai. **Niyam: `M` har sambhav `Y` se bada hona chahiye.**

Key kitni badi? `X * M` `400000 · 400001` ho sakta hai, lagbhag **1.6 · 10^11**. Ye 32-bit `int` me nahi aata, jo lagbhag 2.1 · 10^9 par ruk jaata hai. To key C++ me `long long` aur Java me `long` hai.

Ab har kadam hai: chalo, key nikaalo, dhoondho, nayi ho to daalo. Har kadam 1 hash lookup.

Chalo Example 1 keys ke saath chalaate hain. `OFF = 200000` aur `M = 400001` ke saath keys lambe numbers hain, to pairs dekhte hain aur packing par bharosa karte hain:

- shuruaat `(0, 0)` → daala. Size 1.
- `(1, 0)`, `(1, 1)`, `(0, 1)` → har ek naya. Size 4.
- `(0, 0)` → iski key pehle se set me hai. Size 4 rehta hai.
- `(1, 0)` → pehle se hai. Size 4.
- `(2, 0)`, `(2, 1)` → naye. Size 6.
- `(1, 1)` → pehle se hai. Size 6.

Hum set ka size, 6, print karte hain.

**Ye sahi kyun hai?** Packing har chauraahe ko apni key deti hai, aur same chauraahe ko hamesha same key. Set har key ek baar rakhta hai. Hum har position ki key daalte hain, shuruaat bhi. To ant me set me har alag chauraahe ki theek 1 key hai, aur uska size jawab hai.

Ab lalchaate galat mod.

Pehla: **bahut chhota multiplier**. Learner likhta hai `key = x * 1000 + y`, sochkar "1000 bada hai". Wo har `y` se bada nahi. Cells `(1, 0)` aur `(0, 1000)` dono ko key 1000 milti hai, to dono visit karne wali walk unhe 1 cell ginti hai. **Par ye galat jawab deta hai!** Sabak: multiplier ko doosre coordinate ki poori range harani chahiye, yahan shift ke baad 4 · 10^5 se zyada values.

Doosra: **Java me chhoota hua cast**. Line

```java
long key = (x + OFF) * M + (y + OFF);
```

64-bit dikhti hai, kyunki left side `long` hai. Par Java right side pehle `int` me nikaalta hai, kyunki uska har hissa `int` hai. `(x + OFF) * M` 1.6 · 10^11 ho sakta hai, to 32 bits me ghoom jaata hai, aur tab jaakar galat result `long` me phailta hai. 2 alag cells ko same ghooma hua key mil sakta hai. Hamare tests me ek walk hai jo 10737 baar right aur phir 156559 baar upar jaati hai; cells `(0, 0)` aur `(10737, 156559)` ko same 32-bit key milti hai, kyunki unki asli keys me theek 2^32 ka farak hai. Fix: guna karne se pehle cast karo: `(long) (x + OFF) * M`.

Teesra: **shuruaat bhoolna**. Agar set khaali shuru ho aur hum sirf har kadam ke baad daalein, to `(0, 0)` gayab hai jab tak walk waapas na aaye. Example 2 5 ki jagah 4 print karta hai.

> **Note:** Jab 2 numbers ko 1 key me pack karo, to 3 cheezein check karo: koi hissa negative nahi (shift karo), multiplier sabse bade doosre hisse se bada hai, aur product tumhare type me aata hai. Java me cast ek factor par baithna chahiye, `(long) a * b`, poore product par nahi.

**C++: packed key ke saath `unordered_set<long long>`.**

```cpp
const long long OFF = 200000, M = 400001;
unordered_set<long long> seen;
seen.reserve(2 * (n + 1));
long long x = 0, y = 0;
seen.insert((x + OFF) * M + (y + OFF));
for (int i = 0; i < n; i++) {
    char c = s[i];
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    seen.insert((x + OFF) * M + (y + OFF));
}
cout << seen.size() << "\n";
```

Kyunki `x`, `y`, `OFF` aur `M` sab `long long` hain, har guna 64-bit hai. Key pehle se ho to `insert` kuch nahi karta, to hum har baar insert kar sakte hain aur ant me `size()` padh sakte hain.

**Java: factor par cast ke saath `HashSet<Long>`.**

```java
final int OFF = 200000, M = 400001;
HashSet<Long> seen = new HashSet<>(2 * (n + 1));
int x = 0, y = 0;
seen.add((long) (x + OFF) * M + (y + OFF));
for (int i = 0; i < n; i++) {
    char c = s.charAt(i);
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    seen.add((long) (x + OFF) * M + (y + OFF));
}
System.out.println(seen.size());
```

`(long) (x + OFF)` pehle factor ko `long` banaata hai, to guna aur jod 64 bits me hote hain. Java me `HashSet<Point>` ke saath `record Point(int x, int y)` doosra saaf choice hai; har cell par thodi zyada memory leta hai, par kabhi collide nahi kar sakta.

## Code likho

Sanity checks:

- Kya shuruaat `(0, 0)` pehle kadam se pehle set me hai?
- Kya dono coordinates shift hue hain taaki packed hisse kabhi negative na hon?
- Kya multiplier sabse bade shifted `y` se bada hai?
- Kya key 64-bit hai, aur Java me kya cast ek factor par hai?
- Kya jawab set ka size hai, `n + 1` me se kuch ghata kar nahi?

[[code-tabs]]

Python set me tuples rakhta hai. C++ aur Java pair ko 64-bit key me pack karte hain. JavaScript use ek saade number me pack karta hai: key 1.7 · 10^11 se neeche rehti hai, JavaScript number ki exact range (2^53) ke kaafi andar. C me hash set nahi hai, to wo `n + 1` keys ek array me likhta hai, `qsort` se sort karta hai, aur wo keys ginta hai jo pichhli se alag hain; ye O(n log n) hai. References `repeats` me dohraav bhi ginte hain, sirf isliye ki dry run unhe dikha sake; jawab set ka size hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har position ya to set me judti hai ya wahan pehle se milti hai.

[[visual:walk-cells-dry-run]]

Shuruaat ke baad 5 positions set me judti hain, aur 3 pehle se wahan milti hain. Set 6 keys ke saath khatam hota hai.

**Time complexity:** average O(n). `n` kadamon me se har ek chalne ke liye O(1) kaam aur 1 hash lookup ya insert karta hai. `set<pair<int, int>>` ke saath ye O(n log n) hota, aur sort wala C version bhi O(n log n) hai. Dono 2 · 10^5 ke liye tez hain.

**Space complexity:** set ke liye O(n): zyada se zyada `n + 1` keys.

Dilchasp observations:

- **Pair bhi key ho sakta hai.** Ya to language pair ko hash karti hai (Python tuple, Java record), ya tum use 1 number me pack karte ho.
- **Packing base-`M` me likhna hai.** Hisson ko non-negative banaane ke liye shift karo, `M` doosre hisse se bada chuno, aur key unique aur ulti ja sakne wali hai.
- **Khatra arithmetic me hai, set me nahi.** Yahan dono galat jawabon me set sahi hai; key tootti hai.
- **Grid array bhi ek set hai,** par sirf jab range chhoti ho. Har disha me 4 · 10^5 tak ki range use bahar kar deti hai.
- **"Kitne alag?" set ka size hai.** Sab daalo aur size padho; haath se ginti nahi.

Humne kaise test kiya:

- Brute force ne, saari positions sort karke, har chhota test check kiya.
- Seedhi walks sabse bada jawab, `n + 1`, deti hain aur chhooti shuruaat pakadti hain.
- `LRLR...` uchhalne wali ya `RULD...` ghoomne wali walk bahut chhote jawab deti hai.
- 2000 oonche columns chadhne wali walk `(0, 1000)` aur `(1, 0)` dono visit karti hai, jo `x * 1000 + y` todti hai.
- 10737 `R` aur phir 156559 `U` wali walk Java ki 32-bit key ko collide karwaati hai.
- 2 · 10^5 naye cells wali walks list wale check se lagbhag 2 · 10^10 comparisons karwaati hain.

Aam galtiyan:

- Shuruaat na daalna.
- Doosre coordinate ki range se chhota multiplier.
- Key 32 bits me nikaalna, ya Java me guna ke baad cast karna.
- Aise key formula me negative coordinates use karna jo non-negative maanta hai.
- Visit hue cells list ya vector me rakhkar usme dhoondhna.
- Poori coordinate range par 2D boolean array try karna.

Is chapter ke related problems: `first-revisit-on-walk` (wahi walk, par do baar dekhe gaye pehle chauraahe par ruko), `longest-consecutive-roll-numbers` (pairs ki jagah akele numbers ka set), aur `four-corner-plots` (rectangles ke kone check karne ke liye points ka set).

Interview follow-ups:

- **Agar walk 3D me ho, upar neeche manzilon ke saath?** 3 hisse pack karo: `key = (X * M + Y) * M + Z`. `M = 400001` ke saath ye lagbhag 6.4 · 10^16 hai, abhi bhi 9.2 · 10^18 se neeche, to 64 bits me aata hai. 4D me nahi aayega.
- **Agar har kadam ke baad batana ho ki ab tak kitne alag cells?** Har kadam ke baad set ka size print karo; aur kuch nahi badalta.
- **Agar 10^6 walkers hon, har ek ki chhoti walk?** Walkers ke beech set clear ya reuse karo, aur ek baar `reserve` karke `unordered_set` ke rehash kharche se bacho.
- **Agar kadam lambe ho sakein, jaise `R 1000000`?** Tab ek kadam cells ka poora segment dhakta hai, aur segments ka union ginna padta hai, jiske liye cells ke set ki jagah har row aur column me segments sort karne padte hain.
- **Agar input koi hamlaawar de jo tumhara hash function jaanta ho?** Fixed hash ko bahut saare collisions me dhakela ja sakta hai. Randomised hash use karo, ya guaranteed O(log n) wale `set<pair<int, int>>` par waapas jao.

**Revision card:** set ko `(0, 0)` se shuru karo; har letter par `x`, `y` chalao; key = `(x + OFF) * M + (y + OFF)`, `M` shifted range se bada, 64 bits me (Java me factor par `(long)`); jawab = set ka size; average O(n).

**Set me kuch bhi rakh sakte ho jise key me badal sako: multiplier dhyan se chunkar key unique banao, aur pehle guna se hi 64 bits me hisaab karke use fit karao.**
