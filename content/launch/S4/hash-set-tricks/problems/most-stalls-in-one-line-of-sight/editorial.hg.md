## Samasya

**Origin ke aaspaas `n` points `(x[i], y[i])` diye hain (koi origin par nahi, repeats allowed), `(0, 0)` se shuru hone wali 1 ray par sabse zyada kitne points hain, wo print karo.**

```
Input:
7
2 4
-1 -2
3 6
1 2
0 5
0 -3
-2 -4

Output:
3
```

Stalls `(1, 2)`, `(2, 4)` aur `(3, 6)` 1 ray par hain. Stalls `(-1, -2)` aur `(-2, -4)` usi seedhi line par hain, par tower ki doosri taraf, to searchlight unhe pehli 3 ke saath roshan nahi kar sakti. Jawab 3 hai, 5 nahi.

## Samasya samjho

Chalo pehle tasveer banate hain. Tower beech me hai. Searchlight ki roshni ek aadhi line hai: wo tower se nikalti hai aur 1 disha me aage jaati hai. Searchlight ko thoda ghumao aur roshni alag stalls se guzarti hai.

- **Ray, line nahi.** Tower se guzarti line dono taraf jaati hai. Ray sirf 1 taraf jaati hai. `(2, 4)` aur `(-2, -4)` tower se guzarti 1 line par hain par 2 ulti rays par.
- **Doori maayne nahi rakhti.** `(1, 2)` aur `(300, 600)` same ray par hain. Roshni hamesha aage jaati hai, aur kuch use rokta nahi.
- **Repeats ginte hain.** Point `(5, 0)` par 2 stalls 2 stalls hain, aur dono roshan hoti hain.
- **Koi stall tower par nahi.** To har stall ki saaf disha hai. `(0, 0)` par stall har ray par hoti, aur problem use mana karti hai.

Sample 1 ki tasveer madad karti hai. Tower ko graph paper ke beech me rakho. Stalls `(1, 2)`, `(2, 4)` aur `(3, 6)` upar aur daayen chadhti hain, har ek pichhli se "1 daayen, 2 upar" ke 1 step aage. Stalls `(-1, -2)` aur `(-2, -4)` usi dhalaan ke saath neeche aur baayen jaati hain. Tower se rakha ruler sab 5 ko chhoota hai, par searchlight tower ki sirf 1 taraf chamakti hai, to wo unme se zyada se zyada 3 tak pahunchti hai. Stalls `(0, 5)` aur `(0, -3)` tower ke theek upar aur theek neeche hain, phir se 2 alag rays par.

Stall `(x, y)` doosri stall `(a, b)` se guzarti ray par kab hai? Jab `(x, y)` `(a, b)` ka **positive** multiple ho: kisi `t > 0` ke liye `(x, y) = t · (a, b)`. Negative `t` use ulti ray par rakh deta.

To humein har stall ke liye uski ray ka ek naam chahiye jo **us ray ki saari stalls ke liye same ho aur baaki sab ke liye alag**. Tab task hai "kaunsa naam sabse zyada baar aata hai?", aur ye hash map ka ginti wala kaam hai.

> **Note:** "Origin se guzarti line par" aur "origin se nikalti ray par" alag sawaal hain jinki keys alag hain. Koi bhi key likhne se pehle poochho: kya ulte points match hone chahiye? Yahan nahi hone chahiye.

Hal ka dhaancha, hal jaane se pehle:

```
read n stalls -> turn each stall into the name of its ray -> count the names in a hash map -> print the largest count
```

### Input ke sawaal

- Kitni stalls? **1 se 10^5 tak.**
- Coordinates kitne bade? **-10^9 se 10^9 tak.** Wo negative ho sakte hain aur 0 bhi, par dono ek saath 0 nahi.
- Kya 2 stalls ek point share kar sakti hain? **Haan.** Har ek phir bhi ginti hai.
- Kya stalls kisi tarah sorted hain? **Nahi.**

### Output ke sawaal

- Kya print hota hai? **1 integer, stalls ki ginti.**
- Ye kitna chhota ho sakta hai? **1.** Kisi bhi stall par nishaana lagao aur wo roshan hai.
- Kitna bada ho sakta hai? **`n`,** jab saari stalls 1 ray par hon, jaise sab ek hi point par. Ye zyada se zyada `10^5` hai, to ginti ke liye `int` kaafi hai. Coordinates aur reduced directions par dhyaan chahiye: `|x| ≤ 10^9` `int` me aata hai, par unme se 2 se bani koi bhi key ko 64 bits chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain.

**Example 1:** Sample 1, upar ki 7 stalls → `3`.

**Kyun ye example?** Isme alag dooriyon par 1 ray par 3 stalls hain, theek ulti ray par 2 stalls, aur vertical axis par ulti dishaon me 2 stalls. Jo key rays ki jagah lines ka naam rakhti hai wo 5 deti hai. Jo key `x = 0` nahi sambhaal sakti wo crash hoti hai ya `(0, 5)` aur `(0, -3)` ko mila deti hai.

**Example 2:** `(5, 0), (5, 0), (10, 0), (-5, 0)` → `3`.

**Kyun ye example?** 2 stalls ek point share karti hain, aur dono gini jaani chahiye. Jo hal pehle dohraaye points hata deta hai wo 2 print karta hai. Isme ek stall seedha baayen bhi hai, jise line key jodkar 4 bana deti.

**Example 3:** `(4, 6), (2, 3), (6, 9), (-2, 3)` → `3`.

**Kyun ye example?** Pehli 3 stalls ka koi coordinate common nahi, phir bhi wo 1 ray par hain: har ek ko uske gcd (2, 1 aur 3) se divide karo aur sab `(2, 3)` ban jaati hain. Aakhri stall sirf `x` ke sign me alag hai, aur wo alag ray par hai, alag angle par.

**Example 4:** `(1000000000, 999999999)` aur `(999999999, 999999998)` → `1`.

**Kyun ye example?** Ye 2 rays alag hain (koi `t` ek point ko doosre me nahi badalta), par unke angles lagbhag `10^-18` radians se alag hain. Jo key angle ya slope ko `double` me rakhti hai wo unhe barabar dekhti hai aur 2 print karti hai.

Chalo Example 1 haath se karte hain, usi tarah jaise code karega.

Har stall ke liye uski ray par **sabse chhota step** dhoondho: wo point `(dx, dy)` jiska stall ek poora multiple ho aur `(dx, dy)` aage divide na ho sake. Wo `(x / g, y / g)` hai jahan `g = gcd(|x|, |y|)`.

- `(2, 4)`: `g = 2`, step `(1, 2)`. `(1, 2)` ki ginti: 1.
- `(-1, -2)`: `g = 1`, step `(-1, -2)`. `(-1, -2)` ki ginti: 1.
- `(3, 6)`: `g = 3`, step `(1, 2)`. `(1, 2)` ki ginti: 2.
- `(1, 2)`: `g = 1`, step `(1, 2)`. `(1, 2)` ki ginti: 3.
- `(0, 5)`: `g = gcd(0, 5) = 5`, step `(0, 1)`. Ginti: 1.
- `(0, -3)`: `g = 3`, step `(0, -1)`. Ginti: 1.
- `(-2, -4)`: `g = 2`, step `(-1, -2)`. `(-1, -2)` ki ginti: 2.

Sabse badi ginti 3 hai.

Observations:

- **Sabse chhota step ray ka naam hai.** Agar `t > 0` ke saath `(x, y) = t · (a, b)`, to dono ko unke gcd se divide karne par same coprime joda milta hai. Agar `t < 0`, to jode dono signs me alag hain.
- **gcd hamesha positive hai.** `g = gcd(|x|, |y|)` kam se kam 1 hai kyunki `(x, y) ≠ (0, 0)`. Positive number se divide karna dono signs rakhta hai, aur yahi 2 taraf ko alag rakhta hai.
- **`gcd(0, k) = k`.** Axis par stall, jaise `(0, -3)`, `(0, -1)` ban jaati hai: koi special case nahi chahiye.
- **Sirf integers.** Key ka har step exact integer arithmetic hai, to koi 2 alag rays rounding se takra nahi sakti.

**gcd kaise nikalta hai.** Euclid ka niyam: `gcd(a, b) = gcd(b, a mod b)`, aur `gcd(a, 0) = a`, sab non-negative numbers par. Stall `(6, 9)` ke liye: `gcd(6, 9) = gcd(9, 6) = gcd(6, 3) = gcd(3, 0) = 3`, to step `(2, 3)` hai. `(0, -3)` ke liye hum `gcd(0, 3) = gcd(3, 0) = 3` lete hain, aur step `(0, -1)` hai. Ye tez kyun hai? 2 rounds ke baad bada number kam se kam aadha ho jaata hai, to `10^9` ke paas ke numbers ke liye bhi ye zyada se zyada lagbhag 60 rounds leta hai; asli sabse bura case, 2 padosi Fibonacci numbers, lagbhag 45 leta hai. Aise rounds saste hain, to `10^5` gcds kuch million simple steps ke padte hain.

**Pehle ek galat mod.** "Same disha" ka pehla khayaal slope `y / x` hai. Ise `double` me rakho aur gino. Example 1 par `(2, 4)` aur `(-2, -4)` dono ka slope 2 hai, to wo saath gine jaate hain. **Par ye galat jawab deta hai!** Ye 5 print karta hai. Slope ek line batata hai, aur line ki 2 taraf hoti hain. Aur `(0, 5)` me `x = 0` hai, to `y / x` zero se divide karta hai. Phir koi angle `atan2(y, x)` par chala jaata hai, jo 2 taraf alag rakhta hai aur `x = 0` sambhaalta hai. Example 4 par ye phir bhi fail hota hai: 2 angles `10^-18` se alag hain, jo `double` (lagbhag 16 significant digits) jitna dikha sakta hai usse bahut neeche, to wo same key ban jaate hain aur ye 2 print karta hai. **Seekh: jab key exact honi chahiye, use integers se banao. Floating-point numbers round hote hain, aur rounding alag cheezon ko mila deti hai.**

**Doosra galat mod.** Chapter ke lesson ne slope ko uske gcd **aur uske sign** se normalise kiya tha, taaki `(dx, dy)` aur `(-dx, -dy)` match karein. Wo step yahan copy karne se `(1, 2)` aur `(-1, -2)` ek key ban jaate hain. Example 1 par ye 5 print karta hai. **Par ye galat jawab deta hai!** Wo sign rule lines ke liye tha, jahan dono dishaayein ek hi cheez hain. **Seekh: sign fix "same line?" ka jawab deta hai. "Same ray?" ke liye signs ko chhod do.**

### Brute force

Seedha tareeka stalls ko seedhe compare karta hai, bina keys ke. Stall `j` stall `i` se guzarti ray par theek tab hai jab:

- 2 points origin se guzarti 1 line par hain: cross product `x[i] · y[j] - y[i] · x[j]` 0 hai, aur
- wo same taraf hain: dot product `x[i] · x[j] + y[i] · y[j]` positive hai.

```
best = 0
for i in 0..n-1:
    c = 0
    for j in 0..n-1:
        if cross(i, j) == 0 and dot(i, j) > 0: c += 1
    best = max(best, c)
print best
```

Ye saaf taur par sahi hai, aur sirf exact integer arithmetic use karta hai. Har product size me `10^18` tak hai, aur difference `2 · 10^18` tak, jo signed 64-bit integer me abhi bhi aata hai (lagbhag `9.2 · 10^18` tak).

Kitna dheema hai? `n²` jode: `n = 10^5` ke liye ye `10^10` checks hain. C++ loop shayad `10^9` simple checks per second karta hai, to ye 1 second ki limit ke saamne 10 seconds ya zyada leta hai. Hamare tests me ye 20 seconds se aage chalta hai. Kuch sau stalls ke liye ye achha checker hai.

Barbaadi kahan hai? Har stall ko "uska group" dhoondhne ke liye har doosri stall se compare kiya jaata hai. Par stall ka group akeli stall se, gcd step se, **naam** diya ja sakta hai. Jab har stall apne group ka naam le chale, to groups ginna hash map ke saath 1 pass hai.

### Optimal

Har stall ke liye:

1. `g = gcd(|x|, |y|)`. Ye kam se kam 1 hai.
2. `dx = x / g`, `dy = y / g`. Division exact hai, aur `x` aur `y` ke signs rehte hain.
3. Key `(dx, dy)` ki ginti me 1 jodo aur best update karo.

Key `(dx, dy)` ko hash map me kaise rakhein?

- Python me tuple `(dx, dy)` achhi key hai.
- C++ me `unordered_map` ke paas `pair` ka hash pehle se nahi hota. Ya to `map<pair<long long, long long>, int>` use karo (har step O(log n), yahan phir bhi tez) ya joda 1 64-bit number me **pack** karo.
- Java me ya to `record Dir(long dx, long dy)` (isko `equals` aur `hashCode` muft milte hain) ya wahi packed `long`.

**Packing.** `dx` aur `dy` `-10^9..10^9` me hain. Dono ko `OFF = 10^9` upar khiskao, taaki wo `0..2 · 10^9` me aa jaayein. Phir base `W = 2 · 10^9 + 1` lo, sabse bade khiske hue value se ek zyada:

```
key = (dx + OFF) * W + (dy + OFF)
```

Alag jode hamesha alag keys dete hain, kyunki doosra hissa hamesha `W` se chhota hai, theek base `W` ke 2 digits ki tarah. Sabse badi key `2 · 10^9 · (2 · 10^9 + 1) + 2 · 10^9` hai, lagbhag `4 · 10^18`, jo signed 64-bit integer me aati hai.

Base maayne rakhta hai. Agar tum `dx * 1000000000 + dy` likho, to doosra hissa `2 · 10^9 + 1` values par chalta hai, base se zyada, aur keys takraati hain: `(1, 999999999)` aur `(2, -1)` dono `1999999999` dete hain. Ye 2 bilkul alag rays hain.

Chalo Example 3 packed key ke saath chalte hain, `OFF = 10^9`, `W = 2 · 10^9 + 1`:

| stall | g | step | key (shifted step) | count |
|---|---|---|---|---|
| (4, 6) | 2 | (2, 3) | (1000000002, 1000000003) | 1 |
| (2, 3) | 1 | (2, 3) | (1000000002, 1000000003) | 2 |
| (6, 9) | 3 | (2, 3) | (1000000002, 1000000003) | 3 |
| (-2, 3) | 1 | (-2, 3) | (999999998, 1000000003) | 1 |

Sabse achha 3 hai.

**C++.**

```cpp
const long long OFF = 1000000000LL, W = 2000000001LL;
unordered_map<long long, int> cnt;
int best = 0;
for (int i = 0; i < n; i++) {
    long long x, y;
    cin >> x >> y;
    long long g = std::gcd(llabs(x), llabs(y));
    long long dx = x / g, dy = y / g;
    long long key = (dx + OFF) * W + (dy + OFF);
    int now = ++cnt[key];
    best = max(best, now);
}
```

`std::gcd` (C++17, `<numeric>` me) ko absolute values di jaati hain, to `g` positive hai. `llabs` `abs` ka `long long` version hai. Sab kuch `long long` hai, to `(dx + OFF) * W` kabhi overflow nahi hota.

**Java.**

```java
static long gcdAbs(long a, long b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b != 0) {
        long t = a % b;
        a = b;
        b = t;
    }
    return a;
}
// for each stall (x, y):
long g = gcdAbs(x, y);
long dx = x / g, dy = y / g;
long key = (dx + OFF) * W + (dy + OFF);
int now = cnt.merge(key, 1, Integer::sum);
best = Math.max(best, now);
```

`cnt.merge(key, 1, Integer::sum)` 1 jodta hai (ya nayi key ke liye 1 rakhta hai) aur nayi ginti lautaata hai. `Math.abs` calls sajaavat nahi hain. Signed numbers par `gcd(b, a % b)` ki tarah likha gcd kuch inputs ke liye **negative** value lautaata hai, kyunki Java ka `%` baayin taraf ka sign rakhta hai. Jaise `gcd(0, -5)` `-5` lautaata hai, aur `(0, -5)` ko `-5` se divide karna `(0, 1)` hai, ulti ray. Isse bura, kisi bhi stall ke liye signed version `gcd(-x, -y) = -gcd(x, y)` deta hai, to `(x, y)` aur `(-x, -y)` ko hamesha same step milta hai: signed gcd chupchaap ray key ko line key bana deta hai. Python me `math.gcd` hamesha non-negative value lautaata hai, to wahan ye jaal nahi aata.

**Ye sahi kyun hai?** Agar 2 stalls 1 ray par hain, to ek doosri ka `t` guna hai `t > 0` ke saath, to wo same signs wale same coprime step me reduce hoti hain, aur ek key share karti hain. Agar wo alag rays par hain, to ya to wo 1 line par nahi (unke coprime steps alag hain) ya ulti taraf hain (unke steps sign me alag hain). Dono haalat me keys alag hain, kyunki packing 1-to-1 hai. To ginti theek har ray ki stalls ki ginti hai, aur sabse badi ginti jawab hai.

**Reduced step unique kyun hai?** Maano 2 stalls `(x, y)` aur `(x', y')` 1 ray par hain, to `t > 0` ke saath `(x', y') = t · (x, y)`. Yahan `t` poora number hona zaroori nahi: `(3, 6)` `(2, 4)` ka `1.5` guna hai. 2 steps ko `(a, b)` aur `(a', b')` likho; dono coprime jode hain aur stall unka poora positive multiple hai. Tab `(a', b')` `(a, b)` ka positive multiple hai, maano `s · (a, b)`, aur `s = a' / a` (ya `b' / b` jab `a = 0`) sabse chhote roop me ek fraction `p / q` hai. Kyunki `a'` aur `b'` poore numbers hain, `q` `a` aur `b` dono ko divide karta hai, to `q = 1`. Kyunki `a'` aur `b'` ka koi common factor nahi, `p` bhi 1 hona chahiye. To `s = 1` aur 2 steps barabar hain. gcd ke kaam karne ki poori wajah yahi hai: har ray ka theek 1 coprime step hai, aur gcd use dhoondhta hai.

**Java me `record` wala tareeka.** Packing ki jagah tum `record Dir(long dx, long dy) {}` likh sakte ho aur `HashMap<Dir, Integer>` use kar sakte ho. Record ko apne fields se `equals` aur `hashCode` milte hain, to same numbers wale 2 `Dir` objects ek hi key hain. Ye packed `long` se thoda dheema hai (har stall par 1 object aur), par overflow nahi ho sakta aur idea ki tarah padha jaata hai. C++ me iska jodidaar `map<pair<long long, long long>, int>` hai, jo har step O(log n) leta hai aur `10^5` stalls ke liye limit ke kaafi andar hai.

**Sorting wala tareeka.** Yahan bhi sorting ek vikalp hai: har step nikaalo, `n` jode sort karo, aur barabar jodon ka sabse lamba block dhoondho. Ye O(n log n) hai. C reference yahi karta hai, kyunki C me hash map nahi. Groups ginne ke liye sorting aur hashing dono theek hain; hashing tab jeetta hai jab jode ek-ek karke aayein aur har pal ginti chahiye.

## Code likho

Pehle sanity checks:

- Kya gcd absolute values ka liya gaya hai, taaki wo positive ho?
- Kya `x` aur `y` ke signs rakhe gaye hain (koi sign fix nahi)?
- Kya key exact hai (integers, `double` nahi), aur kya packing base `dy + OFF` ki range se bada hai?
- Kya key ko chhoone wala sab kuch 64-bit hai?
- Kya dohraaye points ginti me judte hain?
- Kya 1 stall ke liye jawab kam se kam 1 hai?

**Input size ke baare me.** `10^5` tak lines, har ek me 2 numbers. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai; Java chhoti `In` class use karta hai. `10^5` entries wala boxed `HashMap<Long, Integer>` 2 seconds me aaram se chalta hai.

**Brute force ke saath test karo.** 8 tak random stalls aur `-3..3` me coordinates wala stress test line-vs-ray bug aur signed-gcd bug kuch hi koshishon me pakad leta hai, kyunki itni chhoti range me ulte points aam hain. Ye `double` bug ya chhote-base bug ko nahi pakad sakta, kyunki unhe `10^9` ke paas ke coordinates chahiye. Isiliye hidden tests me `10^9` ke paas `t` ke liye `(t, t - 1)` par stalls hain, aur `(1, 999999999 - j)` aur `(2, -1 - j)` jaise jode.

[[code-tabs]]

C++, Java, Python aur JavaScript versions hash map use karte hain. JavaScript numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, aur packed key `4 · 10^18` tak jaati hai, to JavaScript version key ke roop me string `"dx,dy"` use karta hai. C version har stall ko uske step me badalta hai, steps sort karta hai, aur barabar steps ka sabse lamba block ginta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur dekhte hain har stall apne step me badalti hai, aur uski ray ki ginti badhti hai.

[[visual:searchlight-dry-run]]

Step `(1, 2)` 3 tak pahunchta hai, step `(-1, -2)` 2 tak, aur 2 axis stalls ko `(0, 1)` aur `(0, -1)` milte hain. Jawab 3 hai.

**Time complexity:** O(n log C), jahan `C = 10^9` sabse bada coordinate hai. Har stall ko 1 gcd chahiye, jo O(log C) steps leta hai (`10^9` tak ke numbers ke liye zyada se zyada lagbhag 45), aur average O(1) me 1 hash map update. `n = 10^5` ke liye ye kuch million simple steps hain, brute force ke `10^10` ke saamne.

**Space complexity:** hash map ke liye O(n), jisme har stall ki zyada se zyada 1 entry hai.

Dilchasp observations:

- **Normalised key geometry ke sawaal ko ginti ka sawaal bana deti hai.** Jab har stall apni ray ka naam le chale, to angles ya dooriyon ka kuch nahi bachta.
- **gcd aur sign 2 alag faisle hain.** gcd doori hataata hai. Sign rule, agar jodo, ulti dishaon ko mila deta hai. Lines ko dono chahiye; rays ko sirf gcd.
- **Exact keys integer keys honi chahiye.** `double` me slopes aur angles chhote tests par chalte hain aur bade coordinates par fail hote hain, jo sabse bura bug hai.
- **Packing base neeche wale hisse ki range se bada hona chahiye.** Neeche wale hisse ko non-negative banane ke liye khiskao, phir uske maximum se 1 bada base lo.
- **Repeats muft hain.** Hash ginti ek point wali stalls ko bina extra code ke sambhaalti hai.

Humne kaise test kiya:

- Brute force ne, exact cross aur dot products ke saath, har chhota test check kiya.
- Ulti rays par stalls, unme se bahut si 1 line par, sign-fixed key ko pakadti hain.
- 4 aadhe axes par stalls aur `(4, -6)` jaise mixed-sign jode signed gcd ko pakadte hain.
- `10^9` ke paas `t` ke liye `(t, t - 1)` par stalls `atan2` key ko pakadti hain.
- Jode `(1, 999999999 - j)` aur `(2, -1 - j)`, har ek par kai stalls, base `10^9` packing ko pakadte hain.
- Bahut si rays wali `10^5` stalls O(n²) pair check ko pakadti hain.
- 1 point par saari `10^5` stalls sabse bada jawab deti hain.

Aam galtiyan:

- Sign normalise karna, taaki key ray nahi, line batati hai.
- Signed values ka gcd jo negative nikal sakta hai.
- `double` me slopes ya angles, aur `x = 0` par `x` se divide karna.
- Aise base se pack karna jo doosre hisse ki range se chhota ho.
- Ginne se pehle dohraaye points hata dena.

Is chapter ke related problems: `distinct-directions-between-posts` (posts ke jodon ke beech dishaayein, jahan ulti dishaayein **ek hi** hain, to sign fix chahiye), `distinct-cells-on-walk` (grid cell ke liye pair key) aur `four-corner-plots` (corners check karne ke liye point keys ka set).

Interview follow-ups:

- **Agar tower origin ki jagah `(px, py)` par ho?** Pehle use ghatao: `(x - px, y - py)` use karo. Differences `2 · 10^9` tak ja sakte hain, to unhe 64 bits aur bada packing base chahiye.
- **Agar roshni tower se guzarti poori line roshan kare?** Sign rule jodo: agar `dx < 0`, ya `dx == 0` aur `dy < 0`, to dono ka sign ulto. Tab ulti rays ek key share karti hain.
- **Agar kisi bhi line par sabse zyada points chahiye, sirf tower se guzarti nahi?** Har point ko anchor banao aur baaki sab points ki dishaayein gino, jo O(n² log C) hai. Ye classic "max points on a line" hai, aur isme gcd aur sign rule dono chahiye.
- **Agar coordinates real numbers hon, jaise `(0.5, 1.25)`?** gcd ko poore numbers chahiye. Agar input me decimal ke baad fixed jagahen hain, to pehle sab ko 10 ki us power se guna karo aur tum phir integers par ho. Sach me manmaane reals ke saath, tumhe angle se sort karke padosiyon ko ek tolerance ke saath compare karna padega, aur tab interviewer se tay karna hoga ki "same ray par" ka matlab kya hai.
- **Agar searchlight ek sector roshan kare, apne nishaane se angle `α` ke andar ki har stall?** Tab exact keys kaafi nahi. Stalls ko angle se sort karo, aur gol ghera ke chaaron taraf `α` chaudi window khiskao (sorted list par 2 pointers, wrap-around ke liye do baar). Ye O(n log n) hai.
- **Agar koi stall tower par khadi ho sake?** Wo har ray par hai. Aisi stalls alag gino aur sabse achhi ray me jodo (aur agar har stall tower par hai, to jawab `n` hai).

**Revision card:** key = `(x / g, y / g)`, `g = gcd(|x|, |y|)`, signs rakhe; keys hash map me gino; jawab = sabse badi ginti; pack karo `(dx + 10^9) · (2 · 10^9 + 1) + (dy + 10^9)`; O(n log C); koi double nahi, koi sign fix nahi.

**Disha ko hash karne se pehle tay karo ki kya ulti dishaayein ek hi cheez hain; gcd doori hataata hai, aur sirf sign rule 2 taraf ko milata hai.**
