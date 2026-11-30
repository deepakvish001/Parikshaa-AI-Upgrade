## Samasya

**Raaste ki seedhiyon ki oonchaiyan `h[1..n]` di hain. `q` sawaalon ke jawab do: seedhi `l` se seedhi `r` tak chalne ki mehnat, jahan padosi seedhiyon `i` aur `i + 1` ke beech jaane ki keemat `|h[i + 1] - h[i]|` hai, dono dishaon me same.**

```
Input:
6 3
10 40 25 25 60 30
1 6
2 5
5 3

Output:
110
50
35
```

Padosi seedhiyon ke beech keemat `|40 - 10| = 30`, `|25 - 40| = 15`, `|25 - 25| = 0`, `|60 - 25| = 35` aur `|30 - 60| = 30` hai. Seedhi 1 se 6 saare 5 gaps paar karti hai: `30 + 15 + 0 + 35 + 30 = 110`. Seedhi 2 se 5 beech ke 3 paar karti hai: `15 + 0 + 35 = 50`. Seedhi 5 se 3 wapas 2 gaps ke upar se jaati hai: `0 + 35 = 35`.

## Samasya samjho

Turant code par mat koodo. Is problem ka jaal ginti hai, to chalo dhyaan se ginte hain.

`n` **seedhiyan** hain, par mehnat lagti hai ek seedhi se agli tak jaane me. Aise har kadam ko **gap** kehte hain. Gap `i` seedhi `i` aur seedhi `i + 1` ke beech hai, aur uski keemat hai:

```
gap[i] = |h[i + 1] - h[i]|      for i = 1, 2, ..., n - 1
```

To `n` seedhiyon ke **`n - 1` gaps** hain. Ye purani baadh ke khambhon wali baat hai: 6 khambhe, unke beech baadh ke 5 tukde.

Ab seedhi `l` se seedhi `r` tak ki walk, `l ≤ r` ke saath. Ye gap `l` paar karti hai (seedhi `l` se `l + 1`), phir gap `l + 1`, aur aise hi, gap `r - 1` tak (seedhi `r - 1` se seedhi `r`). To ye **gaps `l` se `r - 1`** paar karti hai, yaani `r - l` gaps. Agar `l = r`, to koi nahi, aur mehnat 0 hai.

Example par check karo: seedhi 2 se 5 gaps 2, 3 aur 4 paar karti hai. Ye `5 - 2 = 3` gaps hain, aur sach me `15 + 0 + 35 = 50`. Gaps 2 se 5 nahi: gap 5 seedhi 5 ke baad hai, aur Aaji seedhi 5 par ruk jaati hain.

Baaki details:

- **Keemat absolute difference hai.** 30 cm neeche utarna 30 ka hai, utna hi jitna 30 cm chadhna. Negative keemat kabhi nahi aati.
- **`l` `r` se bada ho sakta hai.** Tab wo raaste par wapas chalti hain, unhi gaps ke upar se. Mehnat utni hi hai jitni `r` se `l` tak, to hum unhe swap kar sakte hain.
- **1 raaste par kai sawaal.** Sawaalon ke beech oonchaiyan nahi badalti. Ye ishaara hai ki kuch kaam ek baar karke dobara use ho sakta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read h -> gap costs -> something built once -> for each question (l, r): put l <= r, answer fast -> print
```

> **Note:** Jab problem padosiyon ke beech jaane ki baat kare, to poochho "kya main items par jod raha hoon ya unke beech ke gaps par?". Gaps items se 1 kam hain, aur aisi problems ki lagbhag har off-by-one galti in 2 ko mila dene se aati hai.

### Input ke baare me sawaal

- Kitni seedhiyan? **1 se 3 · 10^4 tak.** 1 seedhi ke saath koi gap hai hi nahi.
- Kitne sawaal? **1 se 3 · 10^4 tak.**
- Seedhi kitni oonchi? **0 se 10^9 tak.** To 1 gap ki keemat 10^9 tak ho sakti hai.
- Kya `l = r` ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya `l > r` ho sakta hai? **Haan.** Hum unhe swap karte hain.
- Kya oonchaiyan upar-neeche ho sakti hain? **Haan,** kisi bhi pattern me, seedhe hisson ke saath jahan gap ki keemat 0 hai.

### Output ke baare me sawaal

- Ek jawab kitna bada ho sakta hai? **`(n - 1) · 10^9` tak, lagbhag 3 · 10^13.** Ye 32-bit `int` se bahut aage hai, jo 2,147,483,647 par rukta hai. 10^9 ke sirf 3 gaps hi use paar kar dete hain. Jod ke liye **C++ me `long long` aur Java me `long` chahiye.**
- Kya jawab negative ho sakta hai? **Nahi.** Har gap ki keemat 0 ya zyada hai.
- Kitni lines? **Theek `q`,** har sawaal ki 1, input ke kram me.

Chhote sawaal, par ye code tay karte hain: gap list, `r - 1`, swap aur 64-bit type.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** oonchaiyan `10 40 25 25 60 30`, sawaal `1 6`, `2 5`, `5 3` → `110`, `50`, `35`.

**Kyun ye example?** Raasta upar, neeche, seedha, upar aur neeche jaata hai, to har tarah ka gap aata hai. 3 sawaal poora raasta, beech ka ek tukda, aur ek wapsi ki walk (`5 3`) dhakte hain.

**Example 2:** oonchaiyan `5 9 2`, sawaal `2 2`, `1 3` → `0`, `11`.

**Kyun ye example?** `2 2` check karta hai ki khade rehna 0 ka hai. `1 3` 4 chadhta hai aur phir 7 utarta hai, to mehnat 11 hai. Jo hal absolute value bhoolta hai use `(9 - 5) + (2 - 9) = -3` milta hai.

**Example 3:** oonchaiyan `0 1000000000 0 1000000000`, sawaal `1 4`, `4 2` → `3000000000`, `2000000000`.

**Kyun ye example?** Har gap ki keemat 10^9 hai, sabse zyada mumkin. 3 gaps hi 3 · 10^9 banate hain, jo `int` me nahi aata. Isme ek wapsi ki walk bhi hai.

Chalo Example 1 par index 0 se shuru karte hain. Pehle gaps, phir har sawaal:

- Gap 1: `|40 - 10| = 30`. Gap 2: `|25 - 40| = 15`. Gap 3: `|25 - 25| = 0`. Gap 4: `|60 - 25| = 35`. Gap 5: `|30 - 60| = 30`.
- Sawaal `1 6`: gaps 1 se 5: `30 + 15 + 0 + 35 + 30 = 110`.
- Sawaal `2 5`: gaps 2 se 4: `15 + 0 + 35 = 50`.
- Sawaal `5 3`: swap karke `3 5`, gaps 3 se 4: `0 + 35 = 35`.

Observations:

- **Har jawab padosi gaps ke ek block ka jod hai:** gaps `l` se `r - 1`. Ye range sum hai, bas oonchaiyon ki jagah gap list par.
- **Gap list tay hai.** Ye sirf oonchaiyon par nirbhar hai, to saare sawaalon ke liye ek baar ban sakti hai.
- **Disha se farq nahi padta.** `|a - b| = |b - a|`, to har gap dono taraf same keemat ka hai.
- **Absolute value ke bina jod simat jaata.** `(h[2] - h[1]) + (h[3] - h[2]) + ... + (h[r] - h[r - 1])` cancel hokar `h[r] - h[l]` ban jaata hai. To absolute value hi ise saare gaps ka asli jod banati hai.

### Brute force

Seedha tareeka har sawaal ke liye raasta chalta hai.

```
for each question (l, r):
    if l > r: swap l and r
    effort = 0
    for i = l to r - 1:
        effort = effort + |h[i + 1] - h[i]|
    print effort
```

Ye saaf sahi hai: ye theek wahi gaps jodta hai jo Aaji paar karti hain.

Ye kitna dheema hai? Ek sawaal `n - 1` gaps tak paar kar sakta hai, aur `q` sawaal hain. To sabse bura case lagbhag `n · q = 3 · 10^4 · 3 · 10^4 = 9 · 10^8` jod hai. Ye Python aur Java me bahut dheema hai, aur 1 second me C++ me bhi jokhim bhara. Chhote tests ke liye ye accha checker hai, aur yahi hamara `brute.py` hai.

Ye kya barbaad karta hai? Sawaal `1 6` aur `2 5` dono gaps 2, 3 aur 4 jodte hain. Har sawaal apne gaps phir se jodta hai, chahe wahi gaps abhi-abhi jode gaye hon.

### Optimal

Prefix sums **gaps par** banao, ek baar:

```
pre[0] = 0
pre[i] = pre[i - 1] + gap[i]      for i = 1, ..., n - 1
```

`pre[i]` gaps 1 se `i` ki kul keemat hai, yaani seedhi 1 se seedhi `i + 1` tak ki mehnat. Array me `n` dabbe hain, `pre[0]` se `pre[n - 1]` tak, kyunki `n - 1` gaps hain.

Range sum ka niyam kehta hai: gaps `a` se `b` ki keemat `pre[b] - pre[a - 1]` hai. Hamari walk gaps `a = l` se `b = r - 1` paar karti hai. To:

```
effort(l, r) = pre[r - 1] - pre[l - 1]      (after swapping so that l <= r)
```

Bharosa karne se pehle 3 khaas cases check karo:

- `l = r`: `pre[l - 1] - pre[l - 1] = 0`. Sahi, wo hilti nahi.
- `l = 1, r = n`: `pre[n - 1] - pre[0]`, saare `n - 1` gaps. Sahi, aur `pre[n - 1]` aakhri dabba hai, to kuch range se bahar nahi.
- `l = 1`: `pre[r - 1] - pre[0] = pre[r - 1]`, seedhi 1 se seedhi `r` ki mehnat. Sahi.

Chalo Example 1 chalaate hain. Gaps `30 15 0 35 30` hain, to:

```
i:      0   1   2   3   4    5
pre[i]: 0  30  45  45  80  110
```

- Sawaal `1 6`: `pre[5] - pre[0] = 110 - 0 = 110`.
- Sawaal `2 5`: `pre[4] - pre[1] = 80 - 30 = 50`. Gaps 2, 3, 4: `15 + 0 + 35`. Sahi.
- Sawaal `5 3`: swap karke `l = 3, r = 5`. `pre[4] - pre[2] = 80 - 45 = 35`. Gaps 3 aur 4: `0 + 35`. Sahi.

Isi array ko dekhne ka ek doosra, utna hi accha tareeka hai. Maano `cost[i]` seedhi 1 se seedhi `i` tak ki mehnat hai. Tab `cost[1] = 0`, aur `cost[i] = pre[i - 1]`. Seedhi `l` se seedhi `r` ki mehnat `cost[r] - cost[l]` hai: seedhi 1 se seedhi `r` tak jao, aur seedhi 1 se seedhi `l` wala hissa hata do. Ye wahi `pre[r - 1] - pre[l - 1]` hai, bas index 1 se khiska hua. Jo indexing tumhe saaf lage wo chuno, aur phir use `l = r` aur `r = n` se check karo. Unhe milao mat: `cost[r] - cost[l]` aur `pre[r - 1] - pre[l - 1]` sahi hain, par `pre[r] - pre[l - 1]` ek mishran hai, aur wo galat hai.

**Ye sahi kyun hai?** Banaawat se `pre[i]` gaps 1 se `i` ka jod hai. `l ≤ r` ke liye `pre[r - 1]` gaps 1 se `r - 1` ka jod hai, aur `pre[l - 1]` gaps 1 se `l - 1` ka. Unka farq gaps `l` se `r - 1` ka jod hai, jo theek wahi gaps hain jo seedhi `l` aur seedhi `r` ke beech paar hote hain. `l > r` par swap karne se jawab nahi badalta, kyunki wahi gaps paar hote hain aur har ek dono taraf same keemat ka hai.

Ab lalchaane wale galat raaste.

Pehla sabse aam hai. Tumne abhi seekha "range sum = `pre[r] - pre[l - 1]`", to tum theek wahi likh dete ho. Example 1 par sawaal `2 5` `pre[5] - pre[1] = 110 - 30 = 80` deta hai. **Lekin ye galat jawab hai!** 80 gaps 2 se 5 hai, aur gap 5 seedhi 5 ke baad hai, jahan Aaji pehle hi ruk chuki hain. Formula `pre[r] - pre[l - 1]` "items `l` se `r`" ke liye hai. Hamare items gaps hain, aur walk ke gaps `l` se `r - 1` hain. Ye `l = r` ko bhi todta hai: sawaal `2 2` 0 ki jagah `pre[2] - pre[1] = 15` deta. Aur `r = n` ke saath ye `pre[n]` padhta hai, ek dabba jiske peeche koi gap nahi. Seekh: range formula use karne se pehle likho ki range kaunse items dhakti hai, indices ki list ki tarah, aur phir unhe formula me daalo.

> **Note:** Range formulas ke liye acchi aadat: unhe `l = r` par test karo. Items ke jod ke liye jawab 1 item hai. Gaps ke jod ke liye 0 hai. Agar formula alag kahe, to indices 1 se galat hain.

Doosra galat raasta absolute value hata deta hai: `gap[i] = h[i + 1] - h[i]`. Chhote tests jahan raasta sirf upar jaata hai, phir bhi pass hote hain. Par Example 2 par sawaal `1 3` `(9 - 5) + (2 - 9) = -3` deta hai. Asal me poora jod telescope hokar `h[r] - h[l]` ban jaata hai, to code bas 2 seedhiyon ki oonchai ka farq naap raha hai. Ye batata hai Aaji kitna upar pahunchi, ye nahi ki walk kitni bhaari thi.

Teesra galat raasta swap bhool jaata hai. Jab `l > r`, `pre[r - 1] - pre[l - 1]` sahi size ka hai par galat sign ke saath, to sawaal `5 3` `-35` print karta hai. Formula use karne se pehle hamesha jodi ko us kram me laao jo formula maangta hai.

Chautha galat raasta type ka hai. Har gap `int` me aata hai, kyunki wo zyada se zyada 10^9 hai. Par 10^9 ke 3 gaps ka jod 3 · 10^9 hai, 2,147,483,647 se zyada. Java me `int` chupchaap ghoom jaata hai, aur Example 3 sawaal `1 4` ke liye negative number print karta hai. C++ me ye aur bura hai: signed `int` ka overflow undefined behaviour hai.

> **Note:** "Har value int me aati hai" ka matlab ye nahi ki "unka jod aata hai". Sabse bade prefix sum ka andaaza lagao: yahan `(n - 1) · 10^9`, lagbhag 3 · 10^13. Lagbhag 2 · 10^9 se upar kuch bhi ho to `long long` ya `long` chahiye.

**C++: gaps par prefix sums `long long` me.**

```cpp
vector<long long> pre(n, 0);
for (int i = 1; i < n; i++) {
    long long gap = llabs(h[i + 1] - h[i]);
    pre[i] = pre[i - 1] + gap;
}
// for each question:
if (l > r) swap(l, r);
long long effort = pre[r - 1] - pre[l - 1];
```

Oonchaiyan `h` size `n + 1` ke `vector<long long>` me 1-based rakhi hain, to `h[i + 1] - h[i]` 64 bits me nikalta hai, aur `llabs` `long long` ki absolute value hai.

**Java: wahi, `long` ke saath.**

```java
long[] pre = new long[n];
for (int i = 1; i < n; i++) {
    long gap = Math.abs(h[i + 1] - h[i]);
    pre[i] = pre[i - 1] + gap;
}
// for each question:
if (l > r) { int t = l; l = r; r = t; }
long effort = pre[r - 1] - pre[l - 1];
```

Jawab ek `StringBuilder` me ikattha karo aur ant me ek baar print karo. 3 · 10^4 lines ek-ek karke `System.out.println` se print karna kaafi dheema hai.

## Code likho

Agar example aur formula saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya prefix gaps `|h[i + 1] - h[i]|` par bana hai, oonchaiyon par nahi?
- Kya `pre` me `n` dabbe hain, `pre[0] = 0` ke saath, aur kya wo `pre[n - 1]` tak chalta hai?
- Kya formula se pehle `l > r` swap hota hai?
- Kya jawab `pre[r - 1] - pre[l - 1]` hai, aur kya wo `l = r` par 0 deta hai?
- Kya jod rakhne wali har cheez 64-bit hai?
- Kya `n = 1` chalta hai? Gap loop nahi chalta, `pre = [0]`, aur har jawab `pre[0] - pre[0] = 0` hai.
- Kya output 1 buffer me banta hai?

[[code-tabs]]

Saare 5 programs wahi karte hain: gaps par `pre` banane ka 1 pass, phir swap ke baad har sawaal par 1 ghataav. C++, Java aur C 64-bit integers use karte hain. JavaScript ke numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 3 · 10^13 safe hai. Java `In` reader se padhta hai aur `StringBuilder` se print karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise gaps prefix sums bante hain, aur har sawaal 1 ghataav.

[[visual:steps-dry-run]]

5 gaps `pre = 0 30 45 45 80 110` dete hain. Sawaal `1 6` `pre[5] - pre[0]` padhta hai, sawaal `2 5` `pre[4] - pre[1]` padhta hai, aur sawaal `5 3` swap hokar `3 5` banta hai aur `pre[4] - pre[2]` padhta hai. Jawab 110, 50 aur 35 hain.

**Time complexity:** O(n + q). `pre` banane me `n - 1` kadam lagte hain, aur har sawaal O(1) leta hai. `n = q = 3 · 10^4` par ye lagbhag 6 · 10^4 kadam hain, jabki brute force ke 9 · 10^8 tak.

**Space complexity:** `h` aur `pre` ke liye O(n), plus output.

Dilchasp observations:

- **Prefix gaps par jaata hai, items par nahi.** Kya jodna hai ye chunna aadhi problem hai; prefix ka tantra hamesha jaisa hi hai.
- **`n` items ke `n - 1` gaps hain,** aur `l` se `r` ki walk unme se `r - l` paar karti hai. `pre[r - 1]` ka `- 1` seedha yahin se aata hai.
- **Absolute value telescoping rokti hai.** Uske bina farqon ka jod bas `h[r] - h[l]` hai.
- **Symmetric keemat kram ko azaad karti hai.** `l` aur `r` ka swap allowed hai kyunki har gap dono taraf same keemat ka hai.
- **2 indexing, 1 idea.** Gaps par `pre[r - 1] - pre[l - 1]` aur seedhiyon par `cost[r] - cost[l]` khiske hue index ke saath wahi numbers hain.

Humne kaise test kiya:

- Brute force, jo har sawaal seedhi dar seedhi chalta hai, ne har chhota test check kiya.
- `l = r` wale sawaal aur seedhi `n` par khatam hone wale sawaal `pre[r] - pre[l - 1]` ko pakadte hain.
- Upar-neeche jaane wale raaste chhooti absolute value ko pakadte hain.
- Lagbhag aadhe sawaalon me `l > r` hai, jo chhoote swap ko pakadta hai.
- 0, 10^9, 0, 10^9, ... wale raaste har gap ko 10^9 banaate hain aur 32-bit jod ko pakadte hain.
- Seedhe raaste, jahan har jawab 0 hai, check karte hain ki galti se kuch na jude.
- `n = 1` khaali gap list check karta hai.

Aam galtiyan:

- `pre[r] - pre[l - 1]` use karna, jo 1 gap zyada jodta hai.
- Prefix gaps ki jagah oonchaiyon par banana.
- Absolute value bhoolna.
- `l > r` par swap na karna.
- Jod ko `int` me rakhna.
- `pre` ko 1 dabba chhota banana, ya aakhri gap ke baad wala dabba padhna.

Is chapter ke related problems: `rainfall-range-totals` (items par seedha range sum, `pre[r] - pre[l - 1]`), `over-runs-zero-based` (wahi range sums 0-based indices ke saath, jahan off-by-one doosri taraf khisak jaata hai), aur `xor-range-locks` (prefix sum ki jagah prefix XOR, wahi indexing ki saavdhaani ke saath).

Interview follow-ups:

- **Agar upar jaana 2 units per cm aur neeche aana 1 unit per cm ho?** Tab 2 dishaayein alag hain. 2 prefix arrays banao, 1 raaste par aage chalne ke liye aur 1 wapas chalne ke liye, har ek apni gap keemat par, aur sawaal ki disha se array chuno. Ab swap nahi.
- **Agar sawaalon ke beech kisi seedhi ki oonchai badal sakti hai?** Ek badlaav 2 gaps badalta hai, aur unke baad ka har prefix sum. Har badlaav par dobara banana O(n) hai. Kai badlaavon ke saath Fenwick tree jaisa structure chahiye, jo O(log n) me update aur jod karta hai, aur course me aage aata hai.
- **Agar raasta gol ho, to Aaji dono taraf ghoom kar ja sakti hain?** Chhote raaste ki mehnat `min(direct, total - direct)` hai, jahan `total` me seedhi `n` se wapas seedhi 1 wala gap bhi hai.
- **Agar sawaal ho "seedhi `l` se mehnat `E` ke saath Aaji sabse door kaunsi seedhi tak pahunch sakti hain"?** `i` badhne par `pre` sirf badhta hai, to tum aakhri `r` ke liye binary search kar sakte ho jiska `pre[r - 1] - pre[l - 1] ≤ E`. Ye idea is stage me aage binary search ke saath aata hai.
- **Agar walk ka sabse ooncha point bhi chahiye?** Ye range maximum hai, range sum nahi. Prefix sums ghataav karke maximum tak nahi pahunch sakte; alag auzaar chahiye, jaise sparse table.

**Revision card:** gap `i` = `|h[i + 1] - h[i]|`, `i = 1..n - 1` ke liye; `pre[0] = 0`, `pre[i] = pre[i - 1] + gap i`; swap taaki `l ≤ r`; mehnat = `pre[r - 1] - pre[l - 1]` (gaps `l..r - 1`, `l = r` par 0); O(n + q), 64-bit; kabhi `pre[r]` nahi, kabhi `abs` ke bina nahi.

**Pehle tay karo ki tum kya jod rahe ho, items ya unke beech ke gaps; phir range ko indices ki list ki tarah likho, aur prefix formula bina andaaze ke nikal aata hai.**
