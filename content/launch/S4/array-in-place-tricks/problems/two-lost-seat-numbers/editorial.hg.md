## Samasya

**`n` aur `n - 2` alag seat numbers ka ek chart diya hai, har ek 1 se `n` ke beech; 1 se `n` tak ke wo 2 seat numbers print karo jo chart par nahi hain, chhota pehle.**

```
Input:
6
6 1 4 2

Output:
3 5
```

Coach me seats 1 se 6 hain. Chart me 1, 2, 4 aur 6 hain, to seats 3 aur 5 khoyi hui hain. Unhe badhte order me print karo: `3 5`.

## Samasya samjho

Jaldbaazi mat karo. 1 gayab number dhoondhna purana dost hai: 1 se `n` tak jodo, list ka jod ghatao, aur difference gayab number hai. Yahan **2 numbers** gayab hain, aur isse sab badal jaata hai. Ek jod hume `x + y` deta hai, 2 unknowns ke saath 1 equation. Hume ek doosri, alag jaankaari chahiye, aur use paane ka tareeka hi is problem ki asli seekh hai.

Is chapter ke baaki problems ki tarah, ek aasaan version hai aur ek interview version. Aasaan version `n + 1` flags ka extra array use karta hai aur yahan har test pass karta hai. Interview version kehta hai: "**O(1) extra memory, aur chart mat badlo**". Hamara judge memory check nahi kar sakta, par editorial O(1) wala idea sikhata hai, kyunki wahi aapse poocha jaayega.

Input aur output ki shakal:

```
read n -> read n - 2 seat numbers -> print 2 numbers x < y: the seats not on the chart
```

Ye raha Sample 1 ek table me: 1 se 6 tak har seat, aur kya wo chart par hai.

| seat | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| chart par? | haan | haan | nahi | haan | nahi | haan |

Seats 3 aur 5 wo 2 "nahi" wale columns hain. Chart ne unhe order `6 1 4 2` me diya, par us order ka koi matlab nahi: sirf ye maayne rakhta hai ki kaunsi seats maujood hain.

### Input ke baare me sawaal

- `n` kitna bada hai? **2 se 1.4 · 10^5 tak.**
- Chart par kitni seats hain? **Theek `n - 2`.** Jab `n = 2` ho to chart khaali hai aur doosri line par kuch nahi. Numbers ek aise loop me padho jo `n - 2` baar chale, aur wo bas 0 baar chalega.
- Kya chart ke seat numbers alag hain? **Haan.** Koi seat do baar listed nahi.
- Kya wo order me hain? **Nahi.** Wo kisi bhi order me aa sakte hain, badhte, ghatte ya shuffled.
- Kya chart ki seat 0 ya `n` se zyada ho sakti hai? **Nahi.** Har ek 1 aur `n` ke beech hai.

### Output ke baare me sawaal

- Kitne numbers? **Theek 2**, 1 line par, space se alag.
- Kis order me? **Chhoti seat pehle.** `3 5` sahi hai, `5 3` galat.
- Kya 2 khoyi seats barabar ho sakti hain? **Nahi.** Wo 2 alag seats hain.
- Wo kitni badi hain? `n` tak, yaani 140000 tak. Jawab khud chhote hain. Raaste me jo jod hum bana sakte hain wo chhote nahi hain, aur unke saath hum dhyaan rakhenge.

> **Note:** Interview me tareeka chunne se pehle poochho: "Kya main extra memory use kar sakta hoon? Kya list sort ya badal sakta hoon? Kya numbers itne bade ho sakte hain ki overflow ho?" `10^5` tak numbers ki list batati hai ki squares ka jod `2^31 - 1` paar karega, aur neeche ke ek tareeke me theek yahi jaal hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 6`, chart `6 1 4 2` → `3 5`.

**Kyun ye example?** 2 khoyi seats, 3 aur 5, dono odd hain. Ek lubhaane wala shortcut, "seats ko odd aur even me baanto aur har aadhe me 1 khoyi seat dhoondho", yahin fail hota hai, kyunki dono khoyi seats odd aadhe me jaati hain.

**Example 2:** `n = 5`, chart `5 4 1` → `2 3`.

**Kyun ye example?** Khoyi seats padosi hain, aur jo tareeka hum banayenge wo 2 se pehle 3 dhoondhta hai. Ye check karta hai ki hum chhoti seat pehle print karte hain, chahe humne unhe kisi bhi order me dhoonda ho.

**Example 3:** `n = 8`, chart `2 7 4 3 6 5` → `1 8`.

**Kyun ye example?** Khoyi seats bilkul pehli aur bilkul aakhri hain. Jo loops 1 ki jagah 0 se shuru hote hain, ya `n` ki jagah `n - 1` par rukte hain, unme se ek kho dete hain.

**Example 4:** `n = 2`, khaali chart → `1 2`.

**Kyun ye example?** Sabse chhota input: kuch listed nahi aur dono seats khoyi hain. Har tareeke ko khaali doosri line sambhalni hai.

**Pehle ek galat mod.** 1-gayab wali trick kehti hai: `missing = (1 + 2 + ... + n) - sum(chart)`. Example 1 par try karte hain. `1 + 2 + ... + 6 = 21` aur `6 + 1 + 4 + 2 = 13`, to difference `8` hai. **Par ye galat jawab deta hai!** Isliye nahi ki hisaab galat hai: 8 theek `3 + 5` hai. Balki isliye ki 1 number 2 seats nahi bata sakta. `8` `3 + 5` ho sakta hai, `2 + 6`, ya `1 + 7`. **Seekh: 1 equation sirf 1 unknown pakka kar sakti hai. 2 khoye numbers ke liye unke baare me 2 alag facts chahiye.**

Doosra fact kahan se aaye? 2 classic jawab hain.

- **Squares ka jod.** `(1^2 + ... + n^2) - (squares of the chart) = x^2 + y^2`. Ab hum `s = x + y` aur `t = x^2 + y^2` jaante hain. Inse `(y - x)^2 = 2t - s^2`, to `y - x` uska square root hai, aur phir `x = (s - (y - x)) / 2`, `y = (s + (y - x)) / 2`. Example 1 par: `s = 8`, `t = 91 - 57 = 34`, `2 · 34 - 64 = 4`, to `y - x = 2`, `x = 3`, `y = 5`. Chalta hai, sizes ke baare me ek badi chetavni ke saath, jis par hum wapas aayenge.
- **XOR.** Sab ka XOR `x ^ y` deta hai, aur uska 1 bit batata hai ki `x` ko `y` se kaise alag karein. Isme koi multiplication nahi, to ye overflow nahi ho sakta. Isi tareeke ko hum main solution banayenge.

### Brute force

Seedha tareeka: 1 se `n` tak har seat `k` ke liye chart me dekho ki `k` hai ya nahi. Jo 2 seats kabhi nahi milti wahi jawab hain, aur kyunki hum `k` badhte order me try karte hain, wo muft me badhte order me aati hain.

```
lost = []
for k = 1 .. n:
    found = false
    for each seat v on the chart:
        if v == k: found = true, stop scanning
    if not found: add k to lost
print lost[0], lost[1]
```

Ye saaf taur par sahi hai, O(1) extra memory leta hai (jawab ke liye 2 jagah), aur chart kabhi nahi badalta.

Kitna slow hai? `n` seats me se har ek ke liye ye chart scan karta hai, jisme `n - 2` numbers hain. Jab seat listed ho, scan average me beech me rukta hai, to kul lagbhag `n · n / 2` hai. `n = 1.4 · 10^5` ke liye ye lagbhag `9.8 · 10^9` comparisons hain. Hamara C++ version hamare sabse bade tests par 3 second se zyada leta hai, jabki limit 1 second hai.

Barbaadi kahan hai? Chart ka har scan 1 haan/nahi sawaal ka jawab deta hai aur phir jo padha sab bhool jaata hai. Hum chart `n` baar padhte hain. Tez tareeke use ek baar padhte hain aur ek chhota summary rakhte hain jo dono khoyi seats wapas laane ke liye kaafi hai.

### Better

Har seat ka ek flag rakho. `n + 1` size ka `onChart` banao, sab false; chart ki har seat `v` ke liye `onChart[v] = true` set karo; phir `k = 1..n` par chalo aur wo 2 seats print karo jinka flag ab bhi false hai. Ye O(n) time hai aur **is problem ka har test pass karta hai**. Chart sort karke gaps dhoondhna bhi chalta hai, O(n log n) me.

Dono O(n) extra memory lete hain (flags, ya sorted copy). Agar aap chart badal sakte ho, to is chapter ke lesson ke "index as hash" ideas ise in place kar sakte hain: har seat `v` ko position `v - 1` par rakho, phir wo 2 positions padho jinme galat seat hai. Par yahan interview sawaal kehta hai O(1) memory **aur** chart mat badlo. Uske liye hume chart ka summary kuch numbers me chahiye.

### Optimal

**XOR ek aisa jod hai jo pairs ko bhool jaata hai.** Poore numbers ke liye `a ^ a = 0`, `a ^ 0 = a`, aur XORs ka order maayne nahi rakhta. To agar hum aisi list ka XOR lein jisme kuch ko chhod kar har number do baar aata hai, to pairs gayab ho jaate hain aur sirf wo kuch bachte hain.

**Step 1: sab ka XOR lo.** Saari seats `1, 2, ..., n` aur chart ki saari seats ka XOR lo. Har listed seat do baar aati hai, ek baar `1..n` se aur ek baar chart se, aur cancel hoti hai. 2 khoyi seats ek-ek baar aati hain. To result `both = x ^ y` hai.

Example 1 par: `1 ^ 2 ^ 3 ^ 4 ^ 5 ^ 6 = 7`, aur chart deta hai `6 ^ 1 ^ 4 ^ 2 = 1`. `7 ^ 1 = 6`, aur sach me `3 ^ 5 = 6` (binary me `011 ^ 101 = 110`).

Akela `both` hume `x` aur `y` nahi batata. Par ye ek mazboot ishaara hai: **`both` ka ek bit theek wahan 1 hai jahan `x` aur `y` alag hain.** Aur kyunki `x != y`, `both != 0`, to usme kam se kam 1 bit 1 hai.

**Step 2: ek bit chuno jahan wo alag hain.** `both` ka koi bhi 1 bit chalega. Sabse aasaan sabse neeche wala hai: `low = both & -both`. Ye kyun chalta hai? Two's complement me `-both` hai `~both + 1`: har bit palto, phir 1 jodo. Palatne se `both` ke aakhri 0s 1s ban jaate hain, aur 1 jodne par carry unse guzar kar us pehli position par rukta hai jahan `both` me 1 hai. To `both` aur `-both` wo 1 bit share karte hain aur uske upar har bit me alag hain. `&` sirf wo bit rakhta hai. `both = 6 = 110` ke liye `-6` `...010` par khatam hota hai, aur `6 & -6 = 010 = 2`.

**Step 3: baanto aur ek group ka XOR lo.** Har number ko, `1..n` se aur chart se, group A me daalo agar usme bit `low` hai, warna group B me. Tab:

- `x` aur `y` alag groups me jaate hain, kyunki wo bit `low` me alag hain. Maano `x` group A me hai.
- Har listed seat do baar aati hai, aur dono copies ek hi number hain, to dono copies ka bit same hai aur wo ek hi group me jaati hain. Group A ke andar wo cancel hoti hain.
- To group A ka XOR theek `x` hai. Use `g` kaho.

Doosri khoyi seat `both ^ g` hai, kyunki `both ^ g = (x ^ y) ^ x = y`. Hume group B ka XOR kabhi nahi chahiye.

Example 1 par `low = 2` (binary `010`) ke saath:

| seat | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| binary | 001 | 010 | 011 | 100 | 101 | 110 |
| bit 2 hai? | nahi | haan | haan | nahi | nahi | haan |

`1..6` se group A seats 2, 3 aur 6 hai. Chart `6 1 4 2` 6 aur 2 jodta hai. XOR: `2 ^ 3 ^ 6 ^ 6 ^ 2 = 3`. To `g = 3`, aur doosri seat `6 ^ 3 = 5` hai. Jawab `3 5` hai.

**Step 4: order.** Group A ki seat badi wali bhi ho sakti hai. Example 2 par (`n = 5`, chart `5 4 1`), `both = 1 ^ 2 ^ 3 ^ 4 ^ 5 ^ 5 ^ 4 ^ 1 = 2 ^ 3 = 1`, `low = 1`, group A odd numbers hain: seats se `1 ^ 3 ^ 5` aur chart se `5 ^ 1`, to `g = 3` aur doosri `1 ^ 3 = 2`. Humne 3 pehle dhoonda, par print karna hai `2 3`. To `min(g, other)` aur phir `max(g, other)` print karo.

Example 4 bhi check karte hain: `n = 2`, khaali chart. `both = 1 ^ 2 = 3`, `low = 1`, group A sirf seat 1 hai, `g = 1`, doosri `3 ^ 1 = 2`. `1 2` print karo. Khaali chart ko kisi special case ki zaroorat nahi padi.

Ek aur run, jahan baantne wala bit 1 nahi hai. `n = 10` lo chart `1 2 3 5 6 7 9 10` ke saath, to seats 4 aur 8 khoyi hain. `4 = 0100` aur `8 = 1000`, to `both = 1100 = 12` aur `low = 12 & -12 = 4`. `1..10` me bit 4 wali seats 4, 5, 6 aur 7 hain; bit 4 wali chart seats 5, 6 aur 7 hain. Wo jodiyon me cancel hoti hain aur `g = 4` chhodti hain, aur doosri seat `12 ^ 4 = 8` hai. Yahan dono khoyi seats even hain, to parity split unhe phir ek hi group me daal deta. `both` ke sabse neeche ke set bit ko parity ki parwah nahi: wo bas pehli jagah hai jahan 2 seats alag hain.

**Ek aur galat mod: hamesha odd aur even me baantna.** Bit 1 parity bit hai, aur hum me se kuch ek milte-julte problem se "odd aur even me baanto" yaad rakhte hain. Example 1 par odd seats 1, 3, 5 hain aur odd chart seat 1 hai, to odd group deta hai `1 ^ 3 ^ 5 ^ 1 = 6`, aur doosra number `6 ^ 6 = 0`. Ye `0 6` print karta hai. **Par ye galat jawab deta hai!** Dono khoyi seats odd hain, to wo ek hi group me gayin aur cancel hokar `x ^ y` ban gayin. Baantna sirf us bit par chalta hai jahan `x` aur `y` sach me alag hon, aur parity hamesha aisa bit nahi hai. **Seekh: baantne wala bit `x ^ y` se aana chahiye; jis bit par `x ^ y` me 0 hai wo dono khoyi seats ko 1 group me daal deta hai.**

**Squares ke jod wala tareeka, safe tareeke se.** Ise jaanna kaam ka hai, kyunki interviewer aksar ise maan lete hain, aur kyunki ye sizes ki ek seekh hai. `1^2 + ... + n^2 = n(n + 1)(2n + 1)/6`, jo `n = 1.4 · 10^5` ke liye lagbhag `9.1 · 10^14` hai. Ye `2^31 - 1 = 2,147,483,647` se bahut upar hai, to jod ko `long long` (C++) ya `long` (Java) chahiye. Baareek jaal khud square hai: Java me agar `k` ek `int` hai, to `k * k` `long` me judne se **pehle** `int` ki tarah calculate hota hai. 46340 se upar `k` ke liye `k * k` `2^31 - 1` se upar hai aur wrap hokar galat (aksar negative) number ban jaata hai. Listed seats ke wrapped squares cancel ho jaate hain, kyunki wahi galat value judti aur ghatti hai, par agar koi khoyi seat 46340 se upar hai, to uska galat square `t` me reh jaata hai, aur jawab kachra hai. Ek thos case: agar khoyi seats 50000 aur 60000 hain, to `int` ki tarah `50000 * 50000` `2,500,000,000` nahi balki `-1,794,967,296` hai (yaani `2,500,000,000 - 2^32`), aur formula bikhar jaata hai. Java me `(long) k * k` ya C++ me `1LL * k * k` likho. Badi limits par, maano `n` lagbhag `10^7`, to squares ke jod ke liye 64 bits bhi kaafi nahi (wo lagbhag `3.3 · 10^20` hoga), aur aapko 128-bit integers ya koi aur tareeka chahiye. XOR ko in me se koi chinta nahi: uska result input ke sabse bade number se kabhi bada nahi hota.

> **Note:** "Kya ye overflow hoga?" ka ek tez test hai. Limits par expression ki sabse badi value lo aur use `2^31 - 1`, lagbhag `2.1 · 10^9`, se compare karo. Ek seat number zyada se zyada `1.4 · 10^5` hai, theek. Ek square `1.96 · 10^10` tak hai, theek nahi. Squares ka jod `9.1 · 10^14` tak hai, `int` ke liye theek nahi, 64 bits ke liye theek.

**Complexity ke dabbe.** Scan O(n^2) hai. Flags O(n) time aur O(n) memory hain, sort O(n log n). Hum O(n) time se behtar nahi kar sakte, kyunki jo chart seat hum chhod dein wo ek khoyi seat chhupa sakti hai. O(1) memory ke liye hume tay ginti ki running values chahiye jinhe padhte hue update kar sakein; XOR (2 values: `both` aur `g`) aur jod (2 values: `s` aur `t`) dono fit hote hain.

## Code likho

`n` aur chart padho. 2 loops se `both` nikaalo, `low = both & -both`, phir 2 aur loops se `g`, aur 2 seats order me print karo.

**C++.**

```cpp
int both = 0;
for (int k = 1; k <= n; k++) both ^= k;
for (int v : b) both ^= v;
int low = both & -both;
int g = 0;
for (int k = 1; k <= n; k++) {
    if (k & low) g ^= k;
}
for (int v : b) {
    if (v & low) g ^= v;
}
int p = g, q = both ^ g;
if (p > q) swap(p, q);
cout << p << ' ' << q << '\n';
```

Har jagah `int` kaafi hai: XOR kabhi koi number `2^18` se bada nahi banata, kyunki har seat `2^18 = 262144` se neeche hai. `both & -both` kisi bhi positive `int` ke liye theek hai.

**Java.**

```java
int both = 0;
for (int k = 1; k <= n; k++) both ^= k;
for (int v : b) both ^= v;
int low = both & -both;
int g = 0;
for (int k = 1; k <= n; k++) {
    if ((k & low) != 0) g ^= k;
}
for (int v : b) {
    if ((v & low) != 0) g ^= v;
}
int p = g, q = both ^ g;
if (p > q) { int t = p; p = q; q = t; }
System.out.println(p + " " + q);
```

Java me test `(k & low) != 0` hona chahiye: `int` boolean nahi hai. Brackets ka bhi dhyaan rakho: `k & low != 0` `k & (low != 0)` padha jaayega aur compile nahi hoga, jo achhi baat hai.

Hamare programs chart ko ek array `b` me rakhte hain, kyunki wo use do baar padhte hain: ek baar `both` ke liye aur ek baar `g` ke liye. Wo array khud input hai, interview sawaal ki read-only list, aur hum usme kabhi nahi likhte. Uske upar jo extra memory hum jodte hain wo kuch `int`s hai. Agar chart sirf ek baar padha ja sakta, to doosra pass mumkin nahi hota, kyunki `low` pehle pass ke baad hi pata chalta hai; neeche ke interview follow-ups iska ek raasta dikhate hain.

Submit karne se pehle sanity checks:

- **Kya seats wale loops 1 se `n` tak chalte hain, dono sire shaamil?** Seat `n` chhootne se Example 3 toot jaata hai.
- **Kya hum theek `n - 2` chart numbers par loop karte hain?** `n` numbers padhne par program us input ka intezaar karega jo kabhi nahi aata.
- **Kya baantne wala bit `both` se liya gaya hai, 1 par fixed nahi?** Example 1 fixed parity bit ko pakadta hai.
- **Kya 2 jawab chhote pehle print hote hain?** Example 2 ulta order pakadta hai.
- **Agar squares ka jod use kiya: kya squares 64 bits me calculate hote hain?** `(long) k * k`, `k * k` nahi.

[[code-tabs]]

C++ aur Java code step by step match karte hain. Python version wahi 4 loops hai Python ke `^` aur `&` ke saath; Python integers kabhi overflow nahi hote, to wahan squares ke jod wala tareeka bhi safe hota. C version `scanf` aur wahi bit tricks use karta hai; JavaScript version isliye chalta hai kyunki uske bitwise operators 32-bit integers use karte hain, aur har seat number fit hota hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain, `n = 6`, chart `6 1 4 2`. Dekho `both` 6 banta hai, baantne wala bit 2 banta hai, aur group XOR `g` 3 par tikta hai.

[[visual:lost-seats-dry-run]]

Bit 2 wali seats 2, 3 aur 6 hain, aur bit 2 wali chart seats 6 aur 2. Wo jodi banakar cancel hoti hain, 3 ko chhod kar. Doosri khoyi seat `6 ^ 3 = 5` hai, aur `3 5` print hota hai.

**Time complexity:** O(n). 4 loops, 2 `n` seats par aur 2 `n - 2` chart numbers par, har ek 1 XOR aur shayad 1 bit test karta hai. `n = 1.4 · 10^5` ke liye ye lagbhag `5.6 · 10^5` seedhe steps hain, jabki scan ke lagbhag `10^10`.

**Space complexity:** O(1) extra: `both`, `low`, `g`, `p` aur `q`. Chart khud `n - 2` numbers ke array me rakha hai, jo input hai.

Dilchasp observations:

- **XOR bina carry ka jod hai.** Isiliye wo kabhi overflow nahi hota aur isiliye `a ^ a = 0`: har bit mod 2 me judta hai.
- **`x ^ y` un bits ko mark karta hai jahan `x` aur `y` alag hain.** Uska koi bhi 1 bit unhe alag karta hai. Sabse neeche wala bas sabse sasta hai nikaalne me.
- **Duplicates hamesha baantne ki ek hi taraf girte hain.** Ek number aur uski copy ke bits same hain, to kisi bhi bit se baantna jodiyon ko saath rakhta hai aur unhe cancel hone deta hai.
- **2 unknowns ko 2 alag facts chahiye.** Jod aur squares ka jod, ya XOR aur uska 1 bit. 3 khoyi seats ke liye zyada chahiye: jaise pehli, doosri aur teesri powers ke jod, ya baar-baar baantne ke saath XOR.
- **Order jawab ka hissa hai.** Group wali trick 2 seats ko us order me dhoondhti hai jo bits par tay hota hai, size par nahi. Print karne se pehle unhe sort karo.

Humne kaise test kiya:

- Brute force (chart seats ka set aur `1..n` ka scan) ne har chhota test check kiya.
- Same parity wali khoyi seats, 2 even seats aur 2 odd seats samet, parity split ko pakadti hain.
- 4 aur 8, ya 8 aur 16 jaisi khoyi seats, jinka sabse neeche ka alag bit ooncha hai, general split bit check karti hain.
- Padosi seats, pehli 2 seats, aakhri 2 seats, seats 1 aur `n`, aur khaali chart ke saath `n = 2` sire check karte hain.
- 46340 se upar ki khoyi seats squares ke jod wale tareeke me `int` square ko pakadti hain.
- Bahut se tests jahan group wali seat badi hai, galat order me print karne ko pakadte hain.
- 1.4 · 10^5 seats har seat ke liye chart scan ko time limit se bahut upar le jaati hain.

Aam galtiyan:

- `x ^ y` ke 1 bit ki jagah bit 1 (odd aur even) par baantna.
- Bina compare kiye group ki seat pehle print karna.
- 64-bit jod me jodne se pehle squares ko `int` (`k * k`) me calculate karna.
- Seats par loops 1 se `n` ki jagah 0 se `n - 1` tak.
- C++ me `k & low != 0` likhna, jahan `!=` `&` se zyada kas kar bandhta hai, to ye `k & 1` test karta hai (aur Java me compile nahi hota).
- Har seat ke liye chart ek baar scan karna: sahi par O(n^2).

Is chapter ke related problems: `all-missing-badges` (har gayab number, in-place marking se), `cyclic-sort-roll-calls` (har value ko uske apne index par rakhna) aur `duplicate-by-cycle-walk` (O(1) memory aur read-only array ke saath 1 dohraayi value, Floyd ki walk se). S2 ka problem `missing-ticket` jod se 1 gayab number dhoondhta hai, wo case jisse ye problem nikalta hai.

Interview follow-ups:

- **Agar 1 seat gayab ho aur 1 seat do baar listed ho to?** Sab ka XOR phir `missing ^ repeated` hai, aur wahi baantna dono dhoondhta hai; phir chart par 1 aur pass batata hai ki 2 me se kaunsi dohraayi hai.
- **Agar 3 seats gayab hon to?** XOR `x ^ y ^ z` deta hai, jo alag hone par bhi 0 ho sakta hai, to seedha baantna fail hota hai. Overflow ka dhyaan rakhte hue 1st, 2nd aur 3rd powers ke jod use karo, ya memory ho to flags.
- **Agar chart ek stream ki tarah aaye jise sirf ek baar padh sakte ho?** `both` rakho aur, 18 bits me se har ek ke liye, un numbers ka alag XOR jinme wo bit hai. Ant me `both` se `low` chuno aur matching group XOR use karo. Ye 19 numbers ki memory hai, phir bhi O(1).
- **Har number do baar aata hai siwaay 2 ke jo ek baar aate hain; unhe dhoondho.** Ye wahi problem hai: jodiyaan cancel hoti hain, XOR `x ^ y` hai, uske sabse neeche ke bit se baanto.
- **Jod aur product kyun nahi?** `1..n` ke product ko chart ke product se bhaag dekar `x · y` lagbhag turant overflow hota hai: `20!` hi `2^63 - 1` paar kar jaata hai.

**Revision card:** `1..n` aur chart ka XOR `x ^ y` hai; `low = both & -both`; ek khoyi seat `g` paane ke liye sirf bit `low` wale numbers ka XOR lo; doosri `both ^ g` hai; chhoti pehle print karo; O(n) time, O(1) memory; kabhi parity se mat baanto, aur jod use karo to squares 64 bits me nikaalo.

**Jab 1 summary number aapko 2 unknowns ka mishran de, to aisi property dhoondho jo unhe alag kare, phir har taraf ka summary alag se banao.**
