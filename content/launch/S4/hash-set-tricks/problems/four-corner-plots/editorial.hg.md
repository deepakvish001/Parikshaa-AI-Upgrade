## Samasya

**Poore-number coordinates wale `n` alag points diye hain. Wo rectangles gino jinki sides axes ke parallel hain, area 0 se zyada hai, aur jinke saare 4 kone in points me hain.**

```
Input:
7
1 1
1 4
5 1
5 4
5 7
8 4
8 7

Output:
2
```

Kone `(1, 1)`, `(5, 1)`, `(1, 4)`, `(5, 4)` wala rectangle poora khoonton wala hai, aur kone `(5, 4)`, `(8, 4)`, `(5, 7)`, `(8, 7)` wala bhi. In khoonton se banne wala har doosra rectangle kam se kam 1 kona chhod deta hai.

## Samasya samjho

Chalo pakka karte hain ki plot kya hai, kyunki definition ka har shabd galat jawabon ki ek poori family hata deta hai.

- **Sides east-west aur north-south chalti hain.** Coordinates me: sides x axis aur y axis ke parallel hain. 45 degrees ghuma hua square nahi ginta, chahe uske 4 kono par khoonte hon.
- **Area 0 se zyada.** Plot ki 2 x values alag hain, aur 2 y values bhi. 1 line par 3 khoonte "patla plot" nahi hain.
- **4 kono me se har ek par khoonta.** Plot ke andar ya uski sides par khade khoonte maayne nahi rakhte; na madad karte hain na nuksaan.
- **Alag plots gino.** 2 plots ek hi hain jab unke 4 kone same hain. Hume 1 plot ko do baar nahi ginna kyunki wo 2 tareekon se mila.

Axis-parallel rectangle 2 x values `x1 < x2` aur 2 y values `y1 < y2` se bataya jaata hai. Tab uske kone `(x1, y1)`, `(x2, y1)`, `(x1, y2)` aur `(x2, y2)` hain. Ye rahe Sample 1 ke khoonte ek chhote naqshe par (north upar hai):

```
y=7   .   P   P
y=4   P   P   P
y=1   P   P   .
     x=1 x=5 x=8
```

Plot `x1 = 1, x2 = 5, y1 = 1, y2 = 4` ke saare 4 kono par khoonte hain. Plot `x1 = 5, x2 = 8, y1 = 4, y2 = 7` ke bhi. Plot `x1 = 1, x2 = 5, y1 = 4, y2 = 7` me `(1, 7)` gaayab hai.

> **Note:** "Har rectangle ko 1 baar gino" wo hissa hai jisme log sabse zyada galti karte hain. Koi bhi loop likhne se pehle tay karo ki rectangle ka kaunsa **1** varnan aap dhoondhoge, aur check karo ki har rectangle ka theek 1 aisa varnan hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the pegs -> put the pegs in a fast "is there a peg here?" structure -> try each pair of pegs as 1 fixed kind of diagonal -> count the pairs whose other 2 corners exist
```

### Input ke sawaal

- Kitne khoonte? **1 se 2000 tak.**
- Coordinates kitne bade? **0 se 10^9 tak,** `x` aur `y` dono. Wo kabhi negative nahi.
- Kya 2 khoonte ek point share kar sakte hain? **Nahi,** saare khoonte alag hain. 2 khoonte ek `x` ya ek `y` share kar sakte hain, bilkul.
- Kya khoonte kisi order me hain? **Nahi,** wo kisi bhi order me aate hain, to code ko sorted input maan kar nahi chalna.

### Output ke sawaal

- Kya print karein? **1 number,** plots ki ginti.
- Wo kitna bada ho sakta hai? Poore grid me sabse zyada plots hote hain. 2000 khoonton ke saath, 44 columns aur 45 rows ka grid unme se 1980 use karta hai aur usme `C(44, 2) · C(45, 2) = 946 · 990 = 936540` plots hain. Ye `int` me aata hai, par hum aadat se ginti 64 bits me rakhte hain.
- Keys ka kya? Hum har khoonte ko 1 number banayenge, `x · 1000000001 + y`. Ye lagbhag `10^18` tak jaata hai, jiske liye 64 bits chahiye: C++ me `long long`, Java me `long`. Yahin laaparwah program toot-ta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain.

**Example 1:** Sample 1 → `2`.

**Kyun ye example?** Isme 2 plots hain jo ek kona share karte hain, `(5, 4)`, aur ek near miss, `(1, 4)` se `(5, 7)` tak ka plot jiska 1 kona gaayab hai. Kona share karna dikhata hai ki khoonte kai plots me dobara use hote hain; near miss dikhata hai ki 3 kone kaafi nahi.

**Example 2:** Sample 2, khoonte `(0, 0)`, `(3, 0)`, `(6, 0)`, `(0, 5)`, `(6, 5)` → `1`.

**Kyun ye example?** Line `y = 0` par 3 khoonte khade hain. Jo program `y1 = y2` wala "rectangle" maan leta hai wo wahan area 0 ke flat plots ginta hai. Khoonta `(3, 0)` asli plot ki ek side par bhi baitha hai aur use jawab nahi badalna chahiye.

**Example 3:** Sample 3, ek poora 3 by 3 grid → `9`.

**Kyun ye example?** Poore grid me 2 columns aur 2 rows ka har chunaav ek plot hai: `3 · 3 = 9`. Double counting dekhne ki ye sabse aasaan jagah hai: jo program har plot ke dono diagonals maan leta hai wo `18` print karta hai.

**Example 4:** khoonte `(0, 5)`, `(5, 0)`, `(5, 10)`, `(10, 5)` → `0`.

**Kyun ye example?** 4 khoonte ek square ke kone hain, par wo square apni nok par khada hai, tirchhi sides ke saath. Ye plot nahi hai, aur jo program sirf "4 khoonte, barabar dooriyon ki 2 jodiyan" check karta hai wo ise galti se ginega.

Chalo Example 1 ko haath se, dheeme tareeke se gino: 2 x values aur 2 y values chunne ka har tareeka likho, aur 4 kone check karo.

x values hain `1, 5, 8`; y values hain `1, 4, 7`.

- `x = 1, 5` ke saath `y = 1, 4`: kone `(1, 1)`, `(5, 1)`, `(1, 4)`, `(5, 4)`. Sab par khoonta. **Plot.**
- `x = 1, 5` ke saath `y = 1, 7`: `(1, 7)` gaayab.
- `x = 1, 5` ke saath `y = 4, 7`: `(1, 7)` gaayab.
- `x = 1, 8` ke saath koi bhi 2 y values: har baar `(1, 7)` ya `(8, 1)` gaayab hai.
- `x = 5, 8` ke saath `y = 1, 4` ya `y = 1, 7`: `(8, 1)` gaayab.
- `x = 5, 8` ke saath `y = 4, 7`: kone `(5, 4)`, `(8, 4)`, `(5, 7)`, `(8, 7)`. Sab par khoonta. **Plot.**

Total: `2`. Ye chalta hai, par saare alag coordinates me se 2 x values aur 2 y values chunna `C(2000, 2)^2` tak hai, lagbhag `4 · 10^12` chunaav. Bahut zyada. Hume plot ka naam rakhne ka zyada samajhdaar tareeka chahiye.

Observations:

- **2 aamne-saamne ke kone plot tay karte hain.** Agar lower-left kona `(x1, y1)` aur upper-right kona `(x2, y2)` pata hai, to baaki 2 kone tay hain: `(x1, y2)` aur `(x2, y1)`.
- **Har plot ka theek 1 lower-left kona aur 1 upper-right kona hai.** To agar hum sirf wahi jodiyan try karein jahan doosra khoonta pehle se strictly east **aur** strictly north me ho, to har plot theek ek baar milta hai, us diagonal se.
- **Strict inequalities area 0 ko bahar rakhti hain.** `x1 < x2` aur `y1 < y2` ka matlab plot ki chaudai aur oonchai positive hai.
- **Asli kaam har jodi par 2 membership sawaal hain.** "Kya `(x1, y2)` khoonta hai? Kya `(x2, y1)` khoonta hai?" Theek yahi hash set O(1) me batata hai.

**Pehle ek galat raasta.** Bahut log likhte hain "khoonton ki har jodi `p < q` try karo jinke x alag aur y alag hon, aur baaki 2 kone check karo". Example 3 par ye `18` print karta hai, `9` nahi. **Lekin ye galat jawab hai!** Plot ke 2 diagonals hain: lower-left se upper-right, aur upper-left se lower-right. Dono test paas karte hain, to har plot do baar gina jaata hai. Ant me 2 se bhaag dena ise theek kar deta hai, par ye kamzor hai: shart thodi badlo aur factor badal jaata hai. **Seekh: jab shapes ko unke kisi hisse se gino, to hissa aisa chuno ki har shape ka theek 1 ho.** Yahan: lower-left/upper-right diagonal.

**Ek doosra galat raasta.** Koi double count ko "`x2 >= x1` aur `y2 >= y1`, aur `p ≠ q`" se theek karta hai. Example 2 par ye `7` print karta hai. **Lekin ye galat jawab hai!** 1 horizontal line par 2 khoonton, `(x1, y1)` aur `(x2, y1)`, ke "baaki kone" `(x1, y1)` aur `(x2, y1)` khud wahi 2 khoonte hain, jo bilkul maujood hain. To ek common line par khoonton ki har jodi flat plot gin li jaati hai. **Seekh: "area 0 se zyada" ka matlab dono axes par strict `<` hai.**

### Brute force

Diagonal fix karo, aur baaki 2 kone khoonton ki seedhi list me dhoondho.

```
count = 0
for each peg (x1, y1):
    for each peg (x2, y2):
        if x2 > x1 and y2 > y1:
            if (x1, y2) is in the list and (x2, y1) is in the list:
                count += 1
print count
```

Upar ke observations se ye sahi hai: har plot apne 1 lower-left/upper-right diagonal se milta hai, aur flat jodiyan chhoot jaati hain.

Ye kitna dheema hai? `n^2` ordered jodiyan hain. Unme se `n · (n - 1) / 2` tak, lagbhag `2 · 10^6`, "east aur north" test paas kar sakti hain: ye tab hota hai jab khoonte south-west se north-east ki taraf chadhte hain, to har jodi diagonal hai. Har aisi jodi `n = 2000` khoonton ki list scan karti hai: lagbhag `4 · 10^9` steps. C++ version 1 second ki limit ke saamne 5 second se zyada chalta hai.

Barbaadi kahan hai? Sawaal "kya `(x1, y2)` par khoonta hai?" poori list chalkar poochha jaata hai, `2 · 10^6` baar. Set iska jawab O(1) me deta hai.

### Optimal

**Khoonton ko hash set me rakho,** phir har kone ka check O(1) hai.

Point ko hash set me kaise daalein? 3 aam tareeke hain:

- **Jodi hi element:** C++ me `set<pair<long long, long long>>` (sorted tree, har lookup O(log n)) ya Java me `record Point(long x, long y)` (jiske `equals` aur `hashCode` dono fields milaate hain).
- **String key** jaise `"5,4"`. Ye har jagah chalti hai par har lookup par nayi string banati hai, jo dheema hai.
- **Har point ka 1 number:** `key = x · B + y`, jahan `B` har `y` se bada hai. Ye sabse tez hai, aur hum yahi use karte hain.

Number key unique kyun hai? Har `y` 0 aur `10^9` ke beech hai, to `B = 10^9 + 1` ke saath value `y` key ko `B` se bhaag dene ka remainder hai, aur `x` quotient. Alag points alag `(x, y)` dete hain, to alag keys. Ye `x` aur `y` ko base `B` me bagal bagal likhne jaisa hai. Sabse badi key `10^9 · (10^9 + 1) + 10^9` hai, lagbhag `10^18`. 64-bit signed integer lagbhag `9.2 · 10^18` tak rakhta hai, to ye fit hai.

**Algorithm:**

```
B = 1000000001
have = { x * B + y for every peg }
count = 0
for each pair of pegs (x1, y1), (x2, y2):
    if x2 > x1 and y2 > y1 and (x1 * B + y2) in have and (x2 * B + y1) in have:
        count += 1
print count
```

Ek chhota speed-up: khoonton ko `x` se sort karo. Tab bade `x` wala khoonta list me sirf baad me aa sakta hai, to andar ka loop `p` ke baad se shuru ho sakta hai. Isse dekhi jaane wali jodiyan aadhi ho jaati hain. Time limit ke liye ye zaroori nahi, par muft hai.

Chalo Example 1 chalaate hain. Sort ke baad khoonte hain `(1, 1), (1, 4), (5, 1), (5, 4), (5, 7), (8, 4), (8, 7)`.

| lower-left | upper-right candidates (east aur north) | dono kono par khoonta? |
|---|---|---|
| (1, 1) | (5, 4), (5, 7), (8, 4), (8, 7) | (5, 4): haan, `(1, 4)` aur `(5, 1)`. Baaki: nahi |
| (1, 4) | (5, 7), (8, 7) | nahi: `(1, 7)` gaayab hai |
| (5, 1) | (8, 4), (8, 7) | nahi: `(8, 1)` gaayab hai |
| (5, 4) | (8, 7) | haan: `(5, 7)` aur `(8, 4)` |
| (5, 7) | koi nahi | - |
| (8, 4) | koi nahi | - |
| (8, 7) | koi nahi | - |

9 diagonals try hote hain aur 2 paas hote hain. Ek hi vertical line ke khoonte, jaise `(1, 1)` aur `(1, 4)`, kabhi diagonal ki tarah try nahi hote, kyunki `x2 > x1` fail hota hai.

Chalo Example 3 bhi chalaate hain, x values `2, 4, 9` aur y values `1, 3, 10` wala poora grid. `(2, 1)` ko lower-left kona lo. Usse strictly east aur north wale khoonte wo 4 khoonte hain jinka `x` `4, 9` me aur `y` `3, 10` me hai, aur unme se har ek ke liye baaki dono kone grid par hain. To `(2, 1)` 4 plots deta hai. `(2, 3)` 2 deta hai (upper-right kone `(4, 10)` aur `(9, 10)`), `(4, 1)` 2 deta hai, aur `(4, 3)` 1. Total `4 + 2 + 2 + 1 = 9`, aur koi plot do baar nahi mila.

**Ek aur sahi raasta: columns se gino.** Khoonton ko `x` se group karo. Plot ki ek left side aur ek right side hai, aur dono same y values ki jodi `(y1, y2)` wale vertical segments hain. To columns ko west se east chalo. Har column ke liye uske khoonton ki har jodi `y1 < y2` likho. Har jodi ke liye jawab me un pehle ke columns ki ginti jodo jinke paas wahi jodi thi, phir us ginti me 1 jodo. Jodi `(y1, y2)` phir se ek key hai, `y1 · B + y2`, key se count ke hash map me.

Example 3 par column `x = 2` me jodiyan `(1, 3)`, `(1, 10)`, `(3, 10)` hain. Pehle kuch nahi aaya, to wo 0 jodti hain, aur har jodi ka count ab 1 hai. Column `x = 4` me wahi 3 jodiyan hain; har ek 1 jodti hai, to jawab 3 hai, aur har count 2 ban jaata hai. Column `x = 9` har jodi ke liye 2 jodta hai: jawab `3 + 6 = 9` hai. Wahi nateeja, alag raasta. Is tareeke ki keemat (column ke khoonte)^2 ka jod hai, jo bhi zyada se zyada lagbhag `n^2 / 2` hai, aur ye tab chamakta hai jab khoonte bahut hon par har column me kam. Hum diagonal version ko mukhya hal rakhte hain kyunki wo seedha set use karta hai aur usme koi special case nahi.

> **Note:** Java me `long key = x * 1000000001 + y;` `int x` ke saath abhi bhi galat hai. Multiplication `int` me hota hai, wrap hota hai, aur sirf wrap hua nateeja `long` me badhta hai. `(long) x * 1000000001 + y` likho, ya `x` aur `y` ko shuru se `long` me padho. C++ me `x * 1000000001LL` ya `long long` variables yahi kaam karte hain.

**C++.**

```cpp
const long long B = 1000000001LL;
unordered_set<long long> have;
for (auto& p : pts) have.insert(p.first * B + p.second);
sort(pts.begin(), pts.end());
long long ans = 0;
for (int p = 0; p < n; p++) {
    long long x1 = pts[p].first, y1 = pts[p].second;
    for (int q = p + 1; q < n; q++) {
        long long x2 = pts[q].first, y2 = pts[q].second;
        if (x2 > x1 && y2 > y1 && have.count(x1 * B + y2) && have.count(x2 * B + y1)) ans++;
    }
}
```

`&&` checks left se right chalte hain aur pehle false par ruk jaate hain, to saste comparisons pehle aate hain aur set se sirf asli diagonals ke liye poochha jaata hai.

**Java.**

```java
final long B = 1000000001L;
HashSet<Long> have = new HashSet<>();
for (long[] pt : pts) have.add(pt[0] * B + pt[1]);
Arrays.sort(pts, (u, v) -> u[0] != v[0] ? Long.compare(u[0], v[0]) : Long.compare(u[1], v[1]));
long ans = 0;
for (int p = 0; p < n; p++) {
    long x1 = pts[p][0], y1 = pts[p][1];
    for (int q = p + 1; q < n; q++) {
        long x2 = pts[q][0], y2 = pts[q][1];
        if (x2 > x1 && y2 > y1 && have.contains(x1 * B + y2) && have.contains(x2 * B + y1)) ans++;
    }
}
```

Yahan coordinates padhte hi `long` hain, to `pt[0] * B` 64-bit product hai. `HashSet<Long>` har key ko box karta hai; zyada se zyada 2000 khoonton aur lagbhag `2 · 10^6` lookups ke saath ye aaram se chalta hai.

**Ye sahi kyun hai?** Har plot ka 1 lower-left kona `(x1, y1)` aur 1 upper-right kona `(x2, y2)` hai jisme `x1 < x2` aur `y1 < y2`, aur dono khoonte hain. Hamare loops wo jodi try karte hain (sort ke baad chhote `x` wala khoonta pehle aata hai), dekhte hain ki `(x1, y2)` aur `(x2, y1)` set me hain, aur use ginte hain. Usi plot ke kono ki koi aur jodi ya to ek `x` ya ek `y` share karti hai, ya uska doosra khoonta pehle ke south-east me hai, to wo `x2 > x1 and y2 > y1` me fail hoti hai. To har plot theek ek baar gina jaata hai. Doosri taraf, gini gayi jodi ke 4 kono par khoonte hain aur chaudai aur oonchai positive hai, to wo asli plot hai.

**Complexity boxes.** Brute force O(n^3) hai. Hash set har jodi ko O(1) banata hai, to kul O(n^2), lagbhag `2 · 10^6` saste steps. Kya behtar kar sakte hain? Khaas tarah ke input ke liye haan (follow-ups dekho), par plots ki ginti khud `10^6` ke paas ho sakti hai, aur sabse bure case me hum har candidate diagonal ko ek baar dekhte hain. `n = 2000` ke liye O(n^2) limits ke kaafi andar hai.

## Code likho

Code par bharosa karne se pehle checks:

- Kya `B` har `y` se bada hai? `B = 10^9 + 1` hai; `B = 10^9` `(x, 10^9)` aur `(x + 1, 0)` ko ek key de deta.
- Kya key 64 bits me nikali gayi, multiplication samet?
- Kya dono comparisons strict hain, `x2 > x1` aur `y2 > y1`?
- Kya har plot sirf 1 diagonal se pahuncha jaata hai?
- Kya code `n < 4` par chalta hai? Loops bas kuch nahi paate aur `0` print karte hain.
- Kya andar ka loop khoonte ko khud se chhodta hai? `q > p` ke saath haan; 2 poore loops ke saath `x2 > x1` pehle hi `q = p` ko reject kar deta hai.

**Input size ke baare me.** Zyada se zyada 2 numbers ki 2000 lines, 40 KB se kam. Tez input phir bhi achhi aadat hai: C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)`, Java me `In` class. Bhaari hissa `2 · 10^6` jodi checks hain, aur wo saste hain.

**Kaunsa set?** C++ me aap `pair<long long, long long>` ko `set` me bhi rakh sakte ho, lesson wala sorted tree. Tab har lookup O(log n) hai, 2000 khoonton ke liye jodiyon ke lagbhag 11 comparisons, to `2 · 10^6` diagonals lagbhag `4 · 10^7` steps lete hain: phir bhi tez. `unordered_set<pair<...>>` apne hash function ke bina compile nahi hota, jo number key ke popular hone ki ek aur wajah hai. Java me `record Point(long x, long y)` ke saath `HashSet<Point>` sabse saaf choice hai; `HashSet<long[]>` ek jaal hai, kyunki arrays `equals` ke liye identity use karte hain, to `contains(new long[]{x, y})` hamesha false hai aur program 0 print karta hai.

**Stress test karo.** Seedhi list wala brute force 10 lines ka hai. Use tez version se `0..5` jaise chhote square me 5 se 30 khoonton wale random tests par milaao, jahan plots aksar bante hain. Flat case ke liye saare khoonte 1 ya 2 lines par wale tests jodo. Aur `10^9` ke paas coordinates wala 1 haath se bana test jodo taaki pakka ho ki key overflow nahi hoti; chhote random tests wo bug kabhi nahi pakdenge.

[[code-tabs]]

C++ aur Java programs line dar line milte hain. C version me hash set nahi hai, to wo is chapter ke lesson ka ek aur tool use karta hai: keys ko ek baar sort karo aur kona binary search se dhoondho, har lookup O(log n), `2 · 10^6` lookups ke liye phir bhi kaafi tez. JavaScript version number key use nahi kar sakta, kyunki `Number` sirf `2^53` tak exact hai, lagbhag `9 · 10^15`, aur hamari keys `10^18` tak jaati hain. Wo har `x` se us line ki `y` values ke `Set` tak ek `Map` rakhta hai, jo 2 levels me ek pair key hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur har khoonte ko baari baari lower-left kona bante dekhte hain.

[[visual:pegged-plots-dry-run]]

`(1, 1)` apna plot `(5, 4)` ke saath paata hai, aur `(5, 4)` apna plot `(8, 7)` ke saath. Har doosra diagonal ek kona chhod deta hai, aur jawab `2` hai.

**Time complexity:** O(n^2) jodi checks, hash set ke saath har ek average O(1), plus sort ke liye O(n log n). `n = 2000` ke liye ye lagbhag `2 · 10^6` checks hain, list search ke lagbhag `4 · 10^9` steps ke saamne.

**Space complexity:** khoonton aur set ke liye O(n).

Dilchasp observations:

- **Shape aksar apne ek chhote hisse se tay hoti hai.** Rectangle 1 diagonal se, square 1 side aur ek disha se, circle 3 points se. Wo hissa dhoondhna aur baaki check karna ginti ka ek aam pattern hai.
- **Hissa aisa chuno ki har shape ka theek 1 ho.** Lower-left/upper-right diagonal unique hai; "koi bhi diagonal" nahi.
- **Jodi `x · B + y` se 1 number ban jaati hai.** Iske liye `B` har `y` se bada, non-negative coordinates (ya unhe aisa banane ke liye shift), aur 64-bit arithmetic chahiye.
- **Lookups haavi hain.** Loops seedhe hain; maayne ye rakhta hai ki "kya ye point khoonta hai?" O(1) ho.
- **Yahan sorting muft speed-up hai, idea nahi.** Ye andar ke loop ko `p` ke baad shuru karne deta hai, par sahi hona strict diagonal rule se aata hai, jo kisi bhi order me chalta hai.
- **Strictness geometry hai.** `<` aur `≤` ka fark rectangle aur segment ka fark hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Sample 3 aur random grids har plot ko do baar ginna pakadte hain.
- Sample 2 aur saare khoonte 1, 2 ya 3 lines par wale tests flat plots pakadte hain.
- Jin tests me plot ke 3 kone aur ek nakli khoonta hai jiski 32-bit wrap hui key gaayab kone ki key ke barabar hai, wo `int` arithmetic me nikali key pakadte hain.
- 0 aur `10^9` par kono wala plot sabse badi keys check karta hai.
- 1980 khoonton ka poora grid sabse badi ginti deta hai, 936540.
- Chadhti patti par 2000 khoonte, jahan lagbhag har jodi diagonal hai, O(n^3) search ko seconds tak chalaate hain.

Aam galtiyan:

- Har plot ko dono diagonals se ginna.
- `≥` use karke flat plots ginna.
- Key ko 32-bit arithmetic me, ya `B = 10^9` ke saath nikaalna.
- Khoonte sorted maan lena jab wo nahi hain.
- Kone ke check ke liye set ki jagah list use karna.

Is chapter ke related problems: `distinct-cells-on-walk` (set me point ek key ki tarah), `most-stalls-in-one-line-of-sight` (disha ek key ki tarah) aur `distinct-directions-between-posts` (points ki saari jodiyan, har jodi ek key me badli hui).

Interview follow-ups:

- **Agar `n` `10^5` ho par alag x values kuch hi hon?** Khoonton ko column se group karo. Har column ke liye uske khoonton ki har jodi `(y1, y2)` ek "vertical side" hai. Gino kitne pehle ke columns me wahi jodi thi, jodi se count ke map ke saath: har match 1 plot hai. Kaam (column size)^2 ka jod hai.
- **Agar sirf squares ginne hon?** Lower-left kona aur diagonal se side ki lambai fix karo: jodi square ka diagonal tabhi hai jab `x2 - x1 = y2 - y1`. Baaki wahi.
- **Agar rectangles tirchhe ho sakte hon?** Tab 2 points shape tay nahi karte. Ek jaani maani trick: points ki jodiyon ko unke midpoint aur lambai se group karo; same midpoint aur lambai wali 2 jodiyan ek rectangle ke diagonals hain.
- **Agar coordinates negative ho sakte hon?** Pehle unhe `10^9` se shift karo, taaki sab non-negative hon, aur `B` ko `2 · 10^9 + 1` tak badhao. Key phir bhi 64 bits me aati hai.
- **Agar ginti ki jagah sabse bade area wala plot chahiye?** Wahi loops use karo aur gine gaye diagonals par `(x2 - x1) · (y2 - y1)` ka maximum rakho. Area `10^18` tak ja sakta hai, to use bhi 64 bits chahiye. Agar koi plot nahi hai, to interviewer ke saath tay karo kya print karna hai, jaise 0.
- **Agar khoonte ek ek karke jude aur har baar ke baad ginti batani ho?** Naya khoonta `(x, y)` naye plots ka lower-left, upper-right, upper-left ya lower-right kona ho sakta hai; har role ko usi set se gino, har naye khoonte par O(n) me.

**Revision card:** lower-left `(x1, y1)` aur upper-right `(x2, y2)` jahan `x1 < x2`, `y1 < y2`; `(x1, y2)` aur `(x2, y1)` ko 64 bits me keys `x · (10^9 + 1) + y` ke hash set me check karo; O(n^2); kabhi `≥` nahi, kabhi dono diagonals nahi, kabhi `int` key nahi.

**Shapes ginne ke liye, har shape ko uske theek 1 chhote hisse se naam do, har sambhav hissa try karo, aur baaki ko hash set se O(1) me check karne do.**
