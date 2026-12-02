## Samasya

**`n` numbers `a[1..n]` diye hain. Har `i` ke liye `a[i]` ko chhod kar baaki saare numbers ka gcd print karo. Phir wo `i` print karo jise hataane se sabse bada gcd milta hai, aur wo gcd. Tie par sabse chhota `i` print karo.**

```
Input:
5
12 18 24 9 30

Output:
3 3 3 6 3
4 6
```

Saare 5 numbers ka gcd 3 hai, kyunki 9 even bhi nahi hai. 9 (house 4) ko chhodne par `12 18 24 30` bachte hain, aur unka gcd 6 hai. Kisi aur number ko chhodne par 9 reh jaata hai, to gcd 3 rehta hai. Bahar rakhne ke liye sabse accha house 4 hai, 6 ki rows ke saath.

## Samasya samjho

Turant code par mat koodo. List ka gcd S1 aur S2 ka task hai. Naya hai "har `i` ke liye, `a[i]` ke alaawa sab": ye `n` alag lists hain, har ek me `n - 1` numbers. Pehle matlab pakka karo, phir gino.

Task, tukde tukde me:

- Kuch numbers ka **gcd** (greatest common divisor) wo sabse bada number hai jo sabko divide kare. Parade ke liye ye wo sabse badi row size hai jo har house me bina koi student bachaaye fit ho.
- **"`a[i]` ke alaawa sab"** ka matlab baaki `n - 1` numbers: `a[1..i-1]` aur saath me `a[i+1..n]`. `i = 1` ke liye left hissa khaali hai; `i = n` ke liye right hissa khaali hai.
- **Line 1 me `n` jawab hain,** house ke order me.
- **Line 2 sabse bada jawab chunti hai,** aur uska house number, **tie par sabse chhota house.**

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> precompute something from the left and from the right -> for each i: answer from 2 lookups -> print line 1, then the best i and its gcd
```

> **Note:** "Har `i` ke liye, `a[i]` ko chhod kar saare elements ke baare me kuch" ek pattern hai jiska apna naam hai: **leave one out**. Jod ke liye tum total me se `a[i]` ghata sakte ho. gcd, min, max ya bina division ke product ke liye nahi, aur standard auzaar prefix aur suffix values hain.

### Input ke baare me sawaal

- Kitne numbers? **2 se 2 · 10^5 tak.** Kam se kam 2, to ek hataane ke baad hamesha 1 number bachta hai.
- Kitne bade? **1 se 10^9 tak.** Koi zero nahi, koi negative nahi.
- Kya numbers repeat ho sakte hain? **Haan.** Saare barabar bhi ho sakte hain.

### Output ke baare me sawaal

- Kya har jawab defined hai? **Haan,** kyunki kam se kam 1 number bachta hai, aur har number kam se kam 1 hai.
- Jawab kitna bada ho sakta hai? **10^9 tak,** jaise `n = 2` ke saath, jahan `i = 1` ka jawab bas `a[2]` hai. gcd kabhi numbers se bada nahi hota, to 32-bit `int` use rakh leta hai; hum phir bhi 64 bits use karte hain, ek aadat jiska koi kharcha nahi.
- Kya kai houses tie ho sakte hain? **Haan,** aur tab sabse chhota house number jeet ta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `12 18 24 9 30` → `3 3 3 6 3`, best `4 6`.

**Kyun ye example?** 1 number (9) sabke gcd ko 6 se 3 tak kheench leta hai. Use hataana hi 6 ki rows paane ka akela tareeka hai. Jo hal sochta hai "number hataane se gcd kabhi nahi badalta" wo yahan fail hota hai.

**Example 2:** `1000000000 999999999` → `999999999 1000000000`, best `2 1000000000`.

**Kyun ye example?** Ye sabse chhota `n`, 2, hai. 1 number hataane par theek 1 number bachta hai, aur 1 number ka gcd khud wo number hai. Isme sabse badi values bhi hain. List ke dono sire ek saath "khaali side" wale cases hain.

**Example 3:** `8 12 8 12` → `4 4 4 4`, best `1 4`.

**Kyun ye example?** Har jawab same hai, to har house tie hai. Niyam kehta hai sabse chhota house jeet ta hai, to jawab house 1 hai. Jo loop best ko `>=` par badalta hai wo house 4 print karta hai.

Chalo index 0 se shuru karte hain aur Example 1 seedhe tareeke se karte hain. Har `i` ke liye baaki 4 numbers ka gcd lo, `gcd(a, b) = gcd(b, a % b)` (Euclid) se:

- `i = 1`: `gcd(18, 24) = 6`, `gcd(6, 9) = 3`, `gcd(3, 30) = 3`. Jawab 3.
- `i = 2`: `gcd(12, 24) = 12`, `gcd(12, 9) = 3`, `gcd(3, 30) = 3`. Jawab 3.
- `i = 3`: `gcd(12, 18) = 6`, `gcd(6, 9) = 3`, `gcd(3, 30) = 3`. Jawab 3.
- `i = 4`: `gcd(12, 18) = 6`, `gcd(6, 24) = 6`, `gcd(6, 30) = 6`. Jawab 6.
- `i = 5`: `gcd(12, 18) = 6`, `gcd(6, 24) = 6`, `gcd(6, 9) = 3`. Jawab 3.

Sabse bada 6 hai, `i = 4` par. Kaam dekho: `gcd(12, 18) = 6` 5 me se 3 rows me nikala gaya. Rows bahut overlap karti hain.

Observations:

- **List ka gcd ek ek number karke banaaya ja sakta hai,** kisi bhi order me: `gcd(a, b, c) = gcd(gcd(a, b), c)`. To ek prefix ka gcd agle prefix tak 1 kadam me badhta hai.
- **"`a[i]` ke alaawa sab" ek prefix aur ek suffix hai.** `a[1..i-1]` prefix hai, `a[i+1..n]` suffix hai, aur 2 hisson ka saath me gcd unke 2 gcds ka gcd hai.
- **gcd ka koi "undo" nahi hai.** Jod ke saath hum total nikaalte aur `a[i]` ghata dete. Par sabke gcd, 3, aur hataaye number, 9, se 6 wapas paane ka koi tareeka nahi. Jab gcd chhota hota hai to jaankari kho jaati hai.
- **Kuch nahi ka gcd 0 hona chahiye,** kyunki har `x` ke liye `gcd(0, x) = x`. gcd ke liye 0 "khaali" value hai, jaise jod ke liye 0 aur gunaa ke liye 1.
- **Har jawab sabke gcd `G` ka multiple hai.** `G` har number ko divide karta hai, to kisi bhi subset ke gcd ko divide karta hai.

gcd ko kisi bhi tarah group kyun kar sakte hain? Ek number `d` `a`, `b` aur `c` ko theek tab divide karta hai jab wo `a` aur `b` dono ko, aur `c` ko bhi divide kare. Jo numbers `a` aur `b` dono ko divide karte hain wo theek `gcd(a, b)` ke divisors hain. To `a, b, c` ke common divisors `gcd(a, b)` aur `c` ke common divisors hain, aur unme sabse bada `gcd(gcd(a, b), c)` hai. Yahi dalil kinhi bhi 2 groups ko jodti hai: ek left hisse aur ek right hisse ka gcd unke 2 gcds ka gcd hai. Tez hal isi ek baat par khada hai.

### Brute force

Seedha tareeka har row shuru se nikaalta hai:

```
for i = 1 to n:
    g = 0
    for j = 1 to n:
        if j != i: g = gcd(g, a[j])
    answer[i] = g
```

Ye saaf sahi hai, aur ye hamara `brute.py` hai. Kitna slow? `n` rows, har ek me `n - 1` gcd calls, to lagbhag `n^2`. `n = 2 · 10^5` ke liye ye lagbhag **4 · 10^10 gcd calls** hain, aur har call kai divisions karti hai. C++ ko bhi minute lagenge. Hamara `wrong-recompute.cpp` theek yahi hai, aur bade tests use rok dete hain.

> **Note:** Jab bhi brute force ki 2 rows apna zyaadatar kaam share karein, poochho kaunsa hissa shared hai. Yahan har row "left hissa + right hissa" hai, aur saari rows ke left hisse bas 1 array ke prefixes hain.

### Optimal

2 arrays banao, 1-based, har sire par ek khaali value ke saath:

```
pre[0] = 0
pre[i] = gcd(pre[i - 1], a[i])        // gcd of a[1..i]
suf[n + 1] = 0
suf[i] = gcd(suf[i + 1], a[i])        // gcd of a[i..n]
```

Tab `a[i]` ke alaawa sabka gcd hai

```
answer[i] = gcd(pre[i - 1], suf[i + 1])
```

`i = 1` ke liye `pre[0] = 0`, aur `gcd(0, suf[2]) = suf[2]`: `a[2..n]` ka gcd, bilkul sahi. `i = n` ke liye `suf[n + 1] = 0`, aur jawab `pre[n - 1]` hai. Dono siron ka 0 har khaas case hata deta hai.

Chalo Example 1 chalaate hain. Numbers `12 18 24 9 30` hain.

```
i:       0   1   2   3   4   5   6
a[i]:        12  18  24  9   30
pre[i]:  0   12  6   6   3   3
suf[i]:      3   3   3   3   30  0
```

- `pre[1] = gcd(0, 12) = 12`, `pre[2] = gcd(12, 18) = 6`, `pre[3] = gcd(6, 24) = 6`, `pre[4] = gcd(6, 9) = 3`, `pre[5] = gcd(3, 30) = 3`.
- Right se: `suf[5] = gcd(0, 30) = 30`, `suf[4] = gcd(30, 9) = 3`, aur phir 3, 3, 3.

Ab har jawab:

- `i = 1`: `gcd(pre[0], suf[2]) = gcd(0, 3) = 3`. Ab tak best: house 1, 3.
- `i = 2`: `gcd(pre[1], suf[3]) = gcd(12, 3) = 3`. Bada nahi.
- `i = 3`: `gcd(pre[2], suf[4]) = gcd(6, 3) = 3`. Bada nahi.
- `i = 4`: `gcd(pre[3], suf[5]) = gcd(6, 30) = 6`. Bada: best house 4, 6.
- `i = 5`: `gcd(pre[4], suf[6]) = gcd(3, 0) = 3`. Bada nahi.

Hum `3 3 3 6 3` aur `4 6` print karte hain, haath wale jaisa hi, 20 gcd calls ki jagah 3 chhote passes me.

**Ye sahi kyun hai?** `pre[i - 1]` `a[1..i-1]` ka gcd hai (ya 0 agar wo hissa khaali ho), `suf[i + 1]` `a[i+1..n]` ka gcd hai (ya 0 agar khaali ho), aur kyunki gcd ko azaadi se group kar sakte hain, un 2 values ka gcd `a[i]` ke alaawa saare numbers ka gcd hai. Best `>` se rakha jaata hai, to sabse badi value tak pahunchne wala pehla house rehta hai.

Ab lubhaane wale galat raaste.

Pehla shortcut hai "numbers jodne par gcd sirf neeche jaata hai, to ek hataane se fark nahi padta". Tab program har house ke liye sabka gcd, `G`, print karta hai. **Isse galat jawab milta hai!** Jo number gcd ko neeche kheenchta hai use hataane se wo badhta hai: Example 1 me 9 hataane se 3 6 ban jaata hai. Hamara `wrong-gcd-of-all.py` ye galti karta hai. Seekh: number jodna gcd ko sirf wahi rakh sakta hai ya ghata sakta hai, matlab ek **hataana** use sirf wahi rakh sakta hai ya **badha** sakta hai, aur wahi badhna theek wo hai jo problem poochhti hai.

Doosra khaali value hai. Kai learners "product 1 se shuru karo" jaante hain aur use copy kar lete hain: `pre[0] = 1`, `suf[n + 1] = 1`. Par har `x` ke liye `gcd(1, x) = 1`, to har prefix 1 ban jaata hai, har suffix 1, aur har jawab 1. Example 1 `1 1 1 1 1` print karta. Hamara `wrong-start-one.java` yahi karta hai. Khaali value wo honi chahiye jo kuch na badle: gcd ke liye wo 0 hai, kyunki `gcd(0, x) = x`.

> **Note:** Har "chalte hue" operation ki khaali value jaano: `+` ke liye 0, `·` ke liye 1, gcd ke liye 0, lcm ke liye 1, max ke liye minus infinity, min ke liye plus infinity. Galat wali se shuru karna ek chupa bug hai, kyunki code phir bhi chalta hai.

Teesra tie ka niyam hai. `if (g >= best)` ke saath same gcd wala baad ka house jagah le leta hai, aur Example 3 `1 4` ki jagah `4 4` print karta hai. Hamara `wrong-last-tie.cpp` yahi karta hai.

Ties ke baare me ek chhoti baat dekhne laayak hai. Jab `n ≥ 3` aur best jawab `G` se **bada** ho, to us tak theek 1 house pahunchta hai. Maan lo house `i` hataane se `g` milta hai aur house `j` hataane se wahi `g`, jahan `i ≠ j`. Tab `g` `a[i]` ke alaawa har number ko divide karta hai, aur `a[j]` ke alaawa har number ko bhi. Saath me ye saare numbers dhak leta hai (kyunki `a[i]` doosre group me hai aur `a[j]` pehle me), to `g` sabko divide karta hai, aur `g ≤ G`. To ties sirf khud `G` value par hote hain, jaise Example 3 me, ya `n = 2` aur 2 barabar numbers ke saath. Tie ka niyam phir bhi maayne rakhta hai, theek un cases me.

**C++: `std::gcd` ke saath prefix aur suffix gcd.**

```cpp
vector<long long> a(n + 2, 0), pre(n + 2, 0), suf(n + 2, 0);
for (int i = 1; i <= n; i++) pre[i] = std::gcd(pre[i - 1], a[i]);
for (int i = n; i >= 1; i--) suf[i] = std::gcd(suf[i + 1], a[i]);
int bestI = 0;
long long bestG = 0;
for (int i = 1; i <= n; i++) {
    long long g = std::gcd(pre[i - 1], suf[i + 1]);
    // append g to line 1
    if (g > bestG) { bestG = g; bestI = i; }
}
// print line 1, then bestI and bestG
```

`std::gcd` C++17 se `<numeric>` me hai, aur `gcd(0, x)` `x` lautata hai, jisse 0 wale sire chalte hain. Arrays me `n + 2` dabbe hain, 0 se `n + 1` tak, to `pre[0]` aur `suf[n + 1]` maujood hain. Kyunki har jawab kam se kam 1 hai, `bestG = 0` `i = 1` par badal jaata hai.

**Java: wahi, apne Euclid ke saath.**

```java
static long gcdOf(long x, long y) {
    while (y != 0) { long t = x % y; x = y; y = t; }
    return x;
}
// ...
long[] pre = new long[n + 2], suf = new long[n + 2];
for (int i = 1; i <= n; i++) pre[i] = gcdOf(pre[i - 1], a[i]);
for (int i = n; i >= 1; i--) suf[i] = gcdOf(suf[i + 1], a[i]);
for (int i = 1; i <= n; i++) {
    long g = gcdOf(pre[i - 1], suf[i + 1]);
    // append g; keep the best with >
}
```

Java ki standard library me `long` ke liye gcd nahi hai (sirf `BigInteger.gcd`), to hum Euclid ka loop likhte hain. `y = 0` ke saath ye turant `x` lautata hai, aur `x = 0` ke saath pehla kadam dono ko badal deta hai: `gcdOf(0, 12)` `t = 0`, `x = 12`, `y = 0` deta hai, aur 12 lautata hai.

## Code likho

Agar 2 arrays saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `pre[0]` aur `suf[n + 1]` 0 ke barabar hain, 1 nahi?
- Kya `pre` left se right aur `suf` right se left chalta hai?
- Kya jawab `gcd(pre[i - 1], suf[i + 1])` hai, jo theek `a[i]` ko chhodta hai?
- Kya best sirf strictly bade gcd par badalta hai?
- Kya print hua house number 1-based hai?
- Kya line 1 single spaces se alag hai, aur line 2 uske neeche?

[[code-tabs]]

Saare 5 programs dono siron par 0 ke saath prefix aur suffix gcds banaate hain, har jawab 1 gcd call se nikaalte hain, aur best `>` se rakhte hain. Python `math.gcd` use karta hai, C++ `std::gcd`, aur Java, C aur JavaScript ek chhota Euclid loop; C++ me hum apne function ka naam kabhi `gcd` nahi rakhte, taaki `std::gcd` se takraav na ho. JavaScript numbers 2^53 tak exact hain, to 10^9 tak ki values safe hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain har house ka jawab 2 lookups se kaise aata hai.

[[visual:leave-one-out-dry-run]]

Prefix gcd 18 par 12 se 6 aur 9 par 3 tak girta hai; suffix gcd 9 se milne tak 30 hai. Sirf house 4 dono taraf ko bina 9 ke dekhta hai: `gcd(6, 30) = 6`.

**Time complexity:** O(n · log V), jahan `V = 10^9` sabse badi value hai. `n` gcd calls ke 3 passes hain, aur 10^9 tak ke numbers ke liye har Euclid call zyada se zyada lagbhag 45 kadam leti hai (worst case 2 padosi Fibonacci numbers hain). `n = 2 · 10^5` ke liye ye 3 · 10^7 se kam saade kadam hain, jabki brute force ke lagbhag 4 · 10^10 gcd calls.

**Space complexity:** `pre`, `suf` aur jawabon ke liye O(n).

Dilchasp observations:

- **Leave one out = prefix + suffix.** Jab operation undo na ho sake, to use dono taraf se rakho aur 2 aadhon ko jodo.
- **Khaali gcd 0 hai.** Isse pehla aur aakhri house bina khaas case ke chalta hai.
- **Number hataana gcd ko sirf wahi rakh sakta hai ya badha sakta hai.** Isliye jawab sabke gcd se aage nikal sakte hain.
- **`n ≥ 3` par `G` se upar ka best jawab unique hai.** Ties sirf `G` par hote hain.
- **Har jawab `G` ka multiple hai.** Kisi bhi output par ek jaldi sanity check.

Humne kaise test kiya:

- Brute force, baaki numbers ka gcd shuru se, ne har chhota test check kiya.
- Jin tests me 1 number gcd ko neeche kheenchta hai, shuru, beech aur aakhir me, wo har house ke liye "sabka gcd" pakadte hain.
- Har test jisme koi jawab 1 se upar hai, khaali gcd 1 pakadta hai.
- Jin tests me har number barabar hai, ya saare jawab `G` ke barabar hain, wo tie par `>=` pakadte hain.
- `n = 2` wale tests 2 khaali sides ek saath check karte hain.
- `n = 2 · 10^5` wale tests `n^2` dobara nikaalne ko minutes chalwaate hain.

Aam galtiyan:

- Har house ke liye saare numbers ka gcd print karna.
- `pre[0]` ya `suf[n + 1]` 1 se shuru karna.
- `pre[i - 1]` ki jagah `pre[i]` use karna, jo `a[i]` ko andar chhod deta hai.
- Best ko `>=` par badalna aur tie par sabse bada house print karna.
- 0-based house number print karna.
- Har row shuru se nikaalna.

Is chapter ke related problems: `lcm-of-list-or-big` (list ka lcm, overflow check ke saath), `largest-common-step` (differences ka gcd, 10^18 tak ke numbers ke liye), aur `max-gcd-pair` (2 numbers ka sabse bada gcd, multiples par chal kar). Prefix sums chapter me wahi "left hissa + right hissa" shakal jod ke liye aati hai.

Interview follow-ups:

- **Agar 1 number ko hataane ke bajaay kisi bhi value me badal sakte ho?** Use baaki ke gcd ke barabar set karo; jawab yahan jaisa hi hai, sabse bada `gcd(pre[i - 1], suf[i + 1])`.
- **Agar 1 number ki jagah ek block `a[l..r]` hataao?** Jawab `gcd(pre[l - 1], suf[r + 1])` hai, wahi 2 arrays.
- **Agar bahut saari queries "`a[l..r]` ka gcd" hon?** Akele prefix gcds iska jawab nahi de sakte, kyunki gcd undo nahi hota. Sparse table O(n log n) taiyaari ke baad har query O(1) me deta hai.
- **`a[i]` ke alaawa saare numbers ka product, bina division ke?** Wahi prefix aur suffix trick, products aur khaali value 1 ke saath.
- **Agar theek 2 numbers hataane hon?** Har `i < j` ke liye 3 hisse jodo: `gcd(pre[i - 1], gcd of a[i+1..j-1], suf[j + 1])`; beech ke hisse ko sparse table chahiye, aur jode ise O(n^2) banaate hain, to pehle structure dhoondho.

**Revision card:** `pre[0] = suf[n + 1] = 0`; `pre[i] = gcd(pre[i - 1], a[i])`, `suf[i] = gcd(suf[i + 1], a[i])`; jawab `gcd(pre[i - 1], suf[i + 1])`; best `>` se; O(n log V).

**Jab operation undo na ho sake, to use ghataane ki koshish mat karo: use left se aur right se nikaalo, aur har "ek ke alaawa sab" 2 aadhon ka 1 jod ban jaata hai.**
