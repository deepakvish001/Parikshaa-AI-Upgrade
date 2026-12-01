## Samasya

**`2n` students hain aur 2 exam centre, har ek me theek `n` seats. Student `i` centre A tak pahunchne ke `a[i]` deta hai aur centre B tak `b[i]`. Har student ko seat do taaki har centre ko theek `n` students milein, aur sabse kam total kiraya print karo.**

```
Input:
3
40 10
15 35
30 32
8 20
25 5
12 50

Output:
82
```

Students 2, 4 aur 6 centre A jaate hain aur `15 + 8 + 12 = 35` dete hain. Students 1, 3 aur 5 centre B jaate hain aur `10 + 32 + 5 = 47` dete hain. Total `35 + 47 = 82` hai, aur 6 students ko 3 aur 3 me baantne ka koi aur tareeka isse sasta nahi.

## Samasya samjho

Chalo dheere chalte hain aur saaf bolte hain ki kya fixed hai aur kya hum chunte hain.

- **Fixed:** kiraye. Har student ke 2 numbers hain, `a[i]` aur `b[i]`.
- **Fixed:** seats. A par theek `n` aur B par theek `n`. Koi ghar nahi rukta, koi do baar nahi baithta.
- **Hum chunte hain:** kaunse `n` students A jaate hain. Baaki `n` B jaate hain, to A ka group chun lena hi sab tay kar deta hai.
- **Hum print karte hain:** 1 number, sabse kam mumkin total.

Niyam "har centre par theek `n`" is problem ka dil hai. Iske bina jawab aasaan hota: har student wahan jaata jahan sasta hai, aur total `min(a[i], b[i])` ka jod hota. Iske saath, kuch students apne saste centre nahi jaa sakte, aur sawaal ban jaata hai **kaun apna sasta centre chhodega, aur kis keemat par?**

Ye Sample 1 ek table me hai, 1 extra row ke saath jo jaldi kaam aayegi:

| student | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| a (fare to A) | 40 | 15 | 30 | 8 | 25 | 12 |
| b (fare to B) | 10 | 35 | 32 | 20 | 5 | 50 |
| a - b | 30 | -20 | -2 | -12 | 20 | -38 |

Students 2, 3, 4 aur 6 A par saste hain. Yaani 3 seats ke liye 4 students. To unme se 1 ko B jaana hi padega, aur A jaane wale 3 students dhyaan se chunne honge.

Solution ka dhaancha, use jaanne se pehle:

```
read n and 2n pairs -> decide the n students for A -> add up the fares -> print 1 number
```

### Input ke baare me sawaal

- Kitne students? **Theek `2n`, `1 ≤ n ≤ 10^5` ke saath, yaani 2 · 10^5 tak.**
- Ek kiraya kitna bada? **0 se 10^9 tak.** 0 kiraya allowed hai (centre ke bagal me rehne wala student).
- Kya `a[i] = b[i]` ho sakta hai? **Haan.** Aise student ko farak nahi padta ki wo kahan baithe.
- Kya students kisi order me hain? **Koi order nahi.** Input ka order kuch nahi kehta, aur ye ishaara hai ki sort karna chalega.

### Output ke baare me sawaal

- Kitne numbers? **1.**
- Kya batwara print karna hai? **Nahi, sirf total.** Kai batware sabse kam total par barabar ho sakte hain, par total khud unique hai, isliye checker exact compare kar sakta hai.
- Total kitna bada ho sakta hai? `2 · 10^5` kiraye, har ek `10^9` tak, to `2 · 10^14` tak. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Ek `int` `2,147,483,647` par ruk jaata hai, lagbhag `2.1 · 10^9`, jise `10^9` dene wale 3 students hi paar kar dete hain.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain.

**Example 1:** upar wala Sample 1 → `82`.

**Kyun ye example?** 6 me se 4 students A pasand karte hain, to "har koi apne saste centre" allowed nahi, aur tay karna padta hai ki A kaun chhodega. Isme aise students bhi hain jo B ko bahut pasand karte hain (students 1 aur 5), to choice ke dono taraf maayne rakhte hain.

**Example 2:** `n = 1`, students `(5, 5)` aur `(7, 3)` → `8`.

**Kyun ye example?** Student 1 ko farak nahi padta, student 2 B ko bahut pasand karta hai. Jawab student 1 ko A par rakhta hai, jabki A uske liye sasta nahi. `a = b` wala student ek free "filler" hai, jo bhi centre use maange.

**Example 3:** `n = 2`, students `(1, 100)`, `(2, 50)`, `(3, 90)`, `(4, 10)` → `64`.

**Kyun ye example?** Sab A pasand karte hain. 2 sabse chhote A kiraye students 1 aur 2 ke hain, par unhe bhejne se `1 + 2 + 90 + 10 = 103` aata hai. Sahi jodi students 1 aur 3 hain, wo 2 students jo B jaane par **sabse zyada khote** hain. Ye example sabse natural galat greedy ko maar deta hai, jaise hum dekhenge.

Chalo Example 3 par shuru se har batwara likhte hain. A ke liye 2 students chunne ke `C(4, 2) = 6` tareeke hain:

- A = {1, 2}: `1 + 2 + 90 + 10 = 103`.
- A = {1, 3}: `1 + 3 + 50 + 10 = 64`.
- A = {1, 4}: `1 + 4 + 50 + 90 = 145`.
- A = {2, 3}: `2 + 3 + 100 + 10 = 115`.
- A = {2, 4}: `2 + 4 + 100 + 90 = 196`.
- A = {3, 4}: `3 + 4 + 100 + 50 = 157`.

Sabse kam 64 hai. Ab dekho {1, 3} kyun jeetta hai. Har student A par sasta hai, to jo B jaata hai wo extra deta hai. Student 2 B par `50 - 2 = 48` extra deta hai, student 4 `10 - 4 = 6` extra. Ye 2 sabse chhote extra hain, to yahi 2 B jaane chahiye. Student 1 `99` extra deta aur student 3 `87` extra: inhe A par hi rehna hai.

Observations:

- **Kiraye ka size akele maayne nahi rakhta.** Maayne rakhta hai student ke 2 kirayon ka fark. Student 2 ka A kiraya doosra sabse chhota hai, par fark chhota hai.
- **Ek student ki choice sirf uska apna kiraya badalti hai.** Seat ki ginti ke alawa students ke beech koi lena-dena nahi.
- **To har student 1 number lekar chalta hai jo batata hai use kitna farak padta hai: `a[i] - b[i]`.** Negative matlab A sasta, positive matlab B sasta, 0 matlab koi pasand nahi.

**Pehle ek galat mod.** Jo greedy sabse pehle dimaag me aata hai wo hai "centre A ko un students se bharo jo wahan pahunchne ka sabse kam dete hain": `a[i]` se sort karo, pehle `n` ko A, baaki B. Theek lagta hai, kyunki hume chhote kiraye chahiye. Example 3 par ye students 1 aur 2 chunta hai aur 103 deta hai. **Par ye galat jawab deta hai!** Jawab 64 hai. Isse bhi chhota counter-example: `n = 1`, students `(1, 0)` aur `(2, 100)`. A kiraye se sort karne par student 1 A jaata hai (kiraya 1) aur student 2 B (kiraya 100): total 101. Dono ko swap karo to `2 + 0 = 2`. Greedy ne sirf `a` dekha aur bhool gaya ki student 1 B muft me jaa sakta tha. **Seekh: jo greedy 2 me se sirf 1 cost dekhta hai wo aadha faisla dekh raha hai. Yahan har choice "B ki jagah A" hai, to sahi key me dono kiraye aane chahiye.**

**Doosra galat mod.** Ek smart koshish: "pehle sabko apne saste centre bhejo. Agar A `n` se zyada hai, to kuch A students ko B bhejo. Unhe bhejo jo B par sabse saste hain, kyunki wo wahan sabse kam dete hain." `n = 1` ke saath `(50, 60)` aur `(1, 40)` try karo. Dono A pasand karte hain. Fix-up us student ko bhejta hai jo B par sabse sasta hai, student 2 (kiraya 40): total `50 + 40 = 90`. Par student 1 ko bhejne se `1 + 60 = 61` aata hai. **Par ye galat jawab deta hai!** Sample 1 bhi ise todta hai: ye 82 nahi, 92 print karta hai. Fix-up B ke kiraye compare karta hai, par move ki cost B ka kiraya nahi hai. Wo hai **extra** jo dena padta hai: `b[i] - a[i]`. Student 2 A par 1 ki jagah B par 40 deta hai, extra 39; student 1 50 ki jagah 60 deta hai, extra 10. **Seekh: jab greedy kuch move karta hai, to move se hone wala badlaav naapo, wo value nahi jahan wo pahunchta hai.**

> **Note:** Kisi bhi greedy par bharosa karne se pehle use 2 ya 3 items se todne ki koshish karo. Yahan zyaadatar galat greedy sirf `n = 1` par fail ho jaate hain: 2 students, 2 mumkin batware. Agar tumhara rule aise case par 2 me se kharab batwara chunta hai jise tum dimaag me check kar sakte ho, to tumne ek galat submission bacha liya.

### Brute force

Seedha tareeka: centre A ke liye `n` students ka har set try karo, har batware ka total nikalo, sabse kam rakho.

```
best = infinity
for each set S of n students out of 2n:
    cost = sum of a[i] for i in S + sum of b[i] for i not in S
    best = min(best, cost)
print best
```

Ye saaf sahi hai, kyunki ye har allowed batwara dekhta hai. Kitna slow hai? Sets ki ginti `C(2n, n)` hai. `n = 10` ke liye wo `184,756` hai, theek. `n = 20` ke liye lagbhag `1.4 · 10^11`, bekaar, aur `n` `10^5` tak jaata hai. Phir bhi ye kaam ka hai: hamara `brute.py` 16 students tak isi se fast solution ko check karta hai.

### Better

Ek table baar-baar ka kaam hata deti hai. Students ko 1-1 karke dekho aur `dp[j]` rakho: ab tak dekhe students me se theek `j` A par hon to ab tak ka sabse kam total. Naya student ya to A par baithta hai (`dp[j - 1] + a[i]` `dp[j]` ka candidate banta hai) ya B par (`dp[j] + b[i]`), jab tak koi centre `n` se upar na jaaye. Saare `2n` students ke baad `dp[n]` jawab hai.

Ye sahi hai aur brute force se bahut tez: `2n` students guna `n + 1` counts, yaani `O(n^2)`. `n = 10^5` par wo `2 · 10^5 · 10^5 = 2 · 10^10` steps hai. Iska hamara C++ version sabse bade tests par 5 seconds se bahut zyada chalta hai, 1 second ki limit ke saamne. Agar har student ke paas alag seat counts ke saath 3 ya zyada choices hoti to ye sahi tool hota, par yahan hum bahut behtar kar sakte hain, kyunki students ek doosre par asar nahi daalte.

### Optimal

Nazariya badlo. **Sabko centre B par rakh kar shuru karo.** Iski cost `B_total = b[1] + b[2] + ... + b[2n]` hai, aur ye abhi allowed nahi (A khaali hai), par shuruaat ke liye badhiya hai. Ab theek `n` students ko B se A bhejna hai. Student `i` ko bhejne se total badalta hai

```
d[i] = a[i] - b[i]
```

kyunki student `b[i]` dena band karta hai aur `a[i]` dena shuru karta hai. Negative `d[i]` bachat hai; positive extra cost. Mukhya baat: **student `i` ko bhejne ka badlaav is par nirbhar nahi ki aur kaun jaata hai.** To aakhri total hai

```
total = B_total + (sum of d[i] over the n students who move to A)
```

`B_total` har batware ke liye same hai. To hume sirf `d` ki wo `n` values chahiye jinka jod sabse chhota ho, aur kisi list ki `n` sabse chhoti values ka jod sabse chhota hota hai. **`d` sort karo aur pehle `n` jodo.**

Chalo Example 1 chalaate hain. `B_total = 10 + 35 + 32 + 20 + 5 + 50 = 152`. Differences `30, -20, -2, -12, 20, -38` hain. Sort karke: `-38, -20, -12, -2, 20, 30`. Pehle 3 ka jod `-70` hai. Total: `152 - 70 = 82`. In 3 values ke peeche students 6, 2 aur 4 hain, theek Samasya wale section ka A group.

Example 3: `B_total = 100 + 50 + 90 + 10 = 250`. Differences `-99, -48, -87, -6`, sort karke `-99, -87, -48, -6`. Pehle 2 ka jod `-186` hai. Total: `250 - 186 = 64`. Jaane wale 2 students 1 aur 3 hain, wahi jo haath ki search me mile.

Example 2: `B_total = 5 + 3 = 8`, differences `0, 4`. Sabse chhota 0 hai, to total `8 + 0 = 8`. Student 1 bina cost ke A jaata hai.

**Ye sahi kyun hai? Exchange argument.** Koi bhi optimal batwara lo, jisme centre A par group `A*` hai. Maan lo ye greedy group `G` (`n` sabse chhote `d`) se alag hai. To koi student `x` `A*` me hai par `G` me nahi, aur koi student `y` `G` me hai par `A*` me nahi. Kyunki `G` me `n` sabse chhote differences hain, `d[y] ≤ d[x]`. Ab dono ko swap karo: `y` ko A bhejo aur `x` ko B. Dono centre par abhi bhi `n` students hain. Total `d[y] - d[x] ≤ 0` se badalta hai, to naya batwara kharab nahi, matlab wo abhi bhi optimal hai. Aur ab wo `G` ke saath 1 student zyada share karta hai. Swap zyada se zyada `n` baar dohraao aur optimal batwara bina kabhi kharab hue `G` ban jaata hai. To `G` bhi optimal hai. **Yahi exchange argument hai: humne kabhi ye prove nahi kiya ki greedy "chatur" hai, sirf ye ki koi bhi optimal jawab kadam-kadam greedy jawab me badla ja sakta hai bina kuch khoye.**

Pehle wale galat greedy par argument ki jaldi jaanch. `(1, 0)` aur `(2, 100)` ke saath differences `1` aur `-98` hain. `a` se sort karne ne student 1 (d = 1) ko A me rakha aur student 2 (d = -98) ko B me. Swap total ko `-98 - 1 = -99` se badalta hai, 101 se 2. Argument theek batata hai ki galat greedy ne kitna khoya.

**Ties ka kya?** Agar 2 students ka `d` same hai, to unme se koi bhi aakhri jaane wala ho sakta hai, aur total same rehta hai. Isiliye statement sirf total maangta hai: batwara unique na ho, par sabse kam total unique hai.

**Doosri taraf se wahi jawab.** B me kuch khaas nahi. Sabko A par rakh kar shuru karo, `a[1] + ... + a[2n]` do, aur sabse chhote `b[i] - a[i]` wale `n` students ko B bhejo. Ye theek wahi `n` students hain jinka `a[i] - b[i]` **sabse bada** hai, jinhe pehle tareeke ne B par chhoda tha. Example 1 par A kirayon ka jod `130` hai, `b - a` ki values sort karke `-30, -20, 2, 12, 20, 38` hain, aur pehle 3 ka jod `-48` hai: phir se `130 - 48 = 82`. Agar tumhare 2 versions kabhi alag jawab dein, to ek me sign ki galti hai.

**Index 0 se haath se run.** Chalo code ko hi Example 1 par trace karte hain, jaise computer karta hai. `total = 0`. Index 0 (student 1): `total = 10`, `d[0] = 30`. Index 1: `total = 45`, `d[1] = -20`. Index 2: `total = 77`, `d[2] = -2`. Index 3: `total = 97`, `d[3] = -12`. Index 4: `total = 102`, `d[4] = 20`. Index 5: `total = 152`, `d[5] = -38`. Sort `d = -38, -20, -12, -2, 20, 30` banata hai. Phir `k = 0` `-38` jodta hai (114), `k = 1` `-20` jodta hai (94), `k = 2` `-12` jodta hai (82). Loop `k = 3 = n` par rukta hai, aur 82 print hota hai. Dhyaan do ki sorted list bhool jaati hai ki har difference kis student ka tha. Koi baat nahi: total ko sirf values chahiye.

**Ek tasveer jo madad karti hai.** Har student ko number line par point `d[i]` par rakho. Bahut baayein wale students A ko pasand karte hain; bahut daayein wale B ko; 0 ke paas wale ko khaas farak nahi. A ki `n` seats `n` sabse baayein points ko milti hain. Cut kahan girta hai isse farak nahi padta (0 ke baayein, jab zyaadatar students B pasand karein, ya 0 ke daayein, jab zyaadatar A pasand karein). Cut ke baayein sab A par baithte hain.

**C++.**

```cpp
long long total = 0;
vector<long long> d(2 * n);
for (int i = 0; i < 2 * n; i++) {
    total += b[i];
    d[i] = a[i] - b[i];
}
sort(d.begin(), d.end());
for (int k = 0; k < n; k++) total += d[k];
```

`d[i]` `-10^9` aur `10^9` ke beech hai aur `int` me aa jaata hai, par `total` nahi aata, isliye dono `long long` hain taaki arithmetic 1 type me rahe.

**Java.**

```java
long total = 0;
long[] d = new long[2 * n];
for (int i = 0; i < 2 * n; i++) {
    total += b[i];
    d[i] = a[i] - b[i];
}
Arrays.sort(d);
for (int k = 0; k < n; k++) total += d[k];
```

Primitive `long[]` par `Arrays.sort` tez hai (ye objects nahi banata). Java me `int` total overflow par crash nahi karta: wo wrap hota aur galat number print karta, aksar negative.

**Complexity ke dabbe.** Brute force exponential hai aur table `O(n^2)`. Kya hum `O(n log n)` se behtar kar sakte hain? Hume sirf `n` sabse chhoti values chahiye, poora sort nahi, to selection algorithm (C++ me `nth_element`) average me `O(n)` deta hai. `2 · 10^5` numbers ke liye sort kuch milliseconds leta hai, isliye jo code doosre padhenge usme simple sort behtar choice hai.

## Code likho

Idea chhota hai; code aur bhi chhota. Likhne se pehle sanity checks:

- Kya hum theek `2n` pairs padhte hain, `n` nahi?
- Kya `d[i]` `a[i] - b[i]` hai, aur kya hum `b` kirayon ke jod se shuru karte hain? (Agar `a` kirayon se shuru karo, to `b[i] - a[i]` lo aur B bhejo. 2 versions mila dena classic galti hai.)
- Kya sort ke baad theek `n` differences jodte hain?
- Kya `total` aur differences 64-bit hain?
- Kya input tez padha jaata hai? 2 · 10^5 lines lagbhag 800 KB hain; C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class.

**Ek chhota stress test.** Ek loop likho jo `n` 1 se 6 tak aur kiraye 0 se 9 tak ke random inputs banaye, fast solution aur brute force chalaaye, aur pehle fark par ruk jaaye. Upar ke 2 galat greedy kuch hi koshishon me fail ho jaate hain. Chhote kiraye `d` me bahut ties banate hain, jo check karta hai ki ties total nahi badalte. Chhota stress test `int` overflow nahi pakdega: uske liye bade kirayon wala test chahiye, isiliye hidden tests me 38000 students hain jo har ek lagbhag `10^9` dete hain.

**Overflow kaisa dikhta hai.** Jis test me har kiraya `10^9` hai aur 38000 students hain, jawab 38000000000000 hai. `int` total wala Java solution aisa number print karta hai jo isse 2^32 ke kisi multiple se alag hai. Kuch crash nahi hota, koi warning nahi aati.

[[code-tabs]]

C++, Java aur Python versions same 3 kadam chalte hain: differences likhte hue B kirayon ka jod nikalo, differences sort karo, pehle `n` jodo. C version `qsort` aur ek comparator se sort karta hai jo `(p > q) - (p < q)` lautata hai, kabhi `p - q` nahi, kyunki 2 `long long` values ka ghataav us `int` ko overflow kar sakta hai jo comparator lautata hai. JavaScript ek `Float64Array` sort karta hai, jo numeric value se sort hota hai (plain array ka `sort()` numbers ko strings ki tarah compare karta). Har total `2^53` se neeche rehta hai, to plain numbers exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Pehle B ka har kiraya joda jaata hai aur differences likhe jaate hain; phir 3 sabse chhote differences jode jaate hain, 1 move ek baar me.

[[visual:exam-centre-dry-run]]

B ke kirayon ka jod 152 hai. Sort ke baad moves `-38`, `-20` aur `-12` jodte hain, aur total 114, 94 aur aakhir me 82 tak girta hai.

**Time complexity:** sort ke liye `O(n log n)`; 2 loops `O(n)`. `2 · 10^5` students ke liye ye kuch million simple steps hain, table ke `2 · 10^10` aur brute force ke usse bhi bahut zyada ke saamne.

**Space complexity:** differences ke liye `O(n)`. Kirayon ko store karne ki zaroorat nahi: C version har pair padhta hai, `b` jodta hai, `a - b` store karta hai, aur pair bhool jaata hai.

Dilchasp observations:

- **2 taraf ki choice ko har item ke 1 number me badlo.** "A ya B" ban gaya "jaao ya nahi, keemat `d[i]` par". 2 options aur fixed counts wale kai assignment problems is trick se hal hote hain.
- **Ek baseline choice ki cost dikha deta hai.** "Sab B par" se shuru karne ne har move ko alag kar diya, aur yahi alagpan greedy ko kaam karne deta hai.
- **Cut kahin bhi gir sakta hai.** Agar zyaadatar students B pasand karte hain, to kuch jaane walon ka `d` positive hai aur jaate hue total badhta hai; koi baat nahi, seats bharni hain.
- **`a = b` wale students free movers hain.** Unka `d = 0` hai, wo sorted list ke beech baithte hain aur jis centre ko zaroorat ho use bharte hain.
- **Proof apne sabse saaf roop me exchange argument hai.** 1 swap, 1 inequality `d[y] ≤ d[x]`, dohraao.

Humne kaise test kiya:

- Brute force (16 students tak saare batware, usse upar table) ne har chhota test check kiya.
- Jin tests me sab A pasand karte hain, ya sab B, wo cut ko 0 se door le jaate hain.
- Ek test jisme sabse chhote A kiraye un students ke hain jo B muft jaate hain, `a[i]` se sort karna pakadta hai.
- Ek test jisme B par sabse sasta student move se sabse zyada khota hai, doosre kiraye wala fix-up pakadta hai; Sample 1 bhi.
- Sabke liye `a = b`, har difference barabar, aur har kiraya 0 wale tests ties aur jawab 0 check karte hain.
- `10^9` ke paas kirayon wale 38000 students `int` total pakadte hain.
- 1-digit kirayon wale 2 · 10^5 students `O(n^2)` table pakadte hain.

Aam galtiyan:

- Sirf `a[i]` (ya sirf `b[i]`) se sort karna.
- Saste-centre batware ke overflow ko extra cost ki jagah doosre centre ke kiraye se theek karna.
- `a[i] - b[i]` se sort karna par phir **sabse bade** differences ko A bhejna.
- `2n` ki jagah `n` pairs padhna.
- `int` total.

Is chapter ke related problems: `cheapest-pairing-of-rates` (sort-phir-match wala ek aur greedy, exchange-argument proof ke saath), `most-shows-one-hall` (chapter ka activity-selection core, isi swap idea se prove) aur `kabaddi-lineup-most-wins` (2 sorted lists aur ek greedy match).

Interview follow-ups:

- **Agar centre A me `p` seats hon aur centre B me `2n - p`?** Wahi idea: sabko B par rakho aur `p` sabse chhote differences bhejo. Proof me kahin `p = n` use nahi hua.
- **Agar centre A me `p` seats hon aur centre B me `q` seats, `p + q > 2n` ke saath?** Ab jaane walon ki ginti `k` `2n - q` aur `p` ke beech badal sakti hai. Sorted differences par chalo: pehle `2n - q` students ko jaana hi hai (B me unke liye jagah nahi), aur uske baad tab tak bhejte raho jab tak `d` negative hai aur A me seat bachi hai.
- **Agar 3 centre hon?** Ab students ke paas 3 options hain aur koi ek number choice ko nahi pakadta. Iske liye minimum-cost flow ya assignment algorithm chahiye, sort nahi.
- **Kya tum batwara bhi print kar sakte ho?** Student ids ko `d` se sort karo (unique jawab ke liye ties me chhoti id) aur pehle `n` ko A mark karo.
- **Kya `O(n)` me ho sakta hai?** Haan, `n`-th sabse chhote difference ke selection (`nth_element`) se, phir uske baayein sab jodo.

**Revision card:** sabko B par shuru karo; `d[i] = a[i] - b[i]`; `d` sort karo, pehle `n` ko `b` ke jod me jodo; `O(n log n)`; 64-bit total; proof: bade `d` wale chune hue student ko chhote `d` wale na chune student se swap karo, kabhi kharab nahi.

**Jab har item ko 2 me se 1 taraf chunni ho aur har taraf fixed ginti ho, to pehle sabko 1 taraf rakho aur items ko is baat se sort karo ki paar jaane me unka kitna lagta hai.**
