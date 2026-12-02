## Samasya

**`n` din ke codes `a[1..n]` diye hain, har ek `2^30` se neeche. Gino ki saare stretches `1 ≤ l ≤ r ≤ n` par `a[l] | a[l + 1] | ... | a[r]` kitni alag values leta hai. Code ke bit `b` ka matlab "pest `b` dikha", to ek stretch ka OR us stretch me dikhe har pest ki report hai.**

```
Input:
6
4 1 0 2 4 8

Output:
12
```

21 stretches hain. Unke OR hain 4, 5, 5, 7, 7, 15 (din 1 se shuru), 1, 1, 3, 7, 15 (din 2), 0, 2, 6, 14 (din 3), 2, 6, 14 (din 4), 4, 12 (din 5) aur 8 (din 6). Alag wale hain 0, 1, 2, 3, 4, 5, 6, 7, 8, 12, 14, 15: 12 codes.

## Samasya samjho

Turant code par mat koodo. "Saare stretches par alag values" ke shabdon me 2 alag kaam chhupe hain, aur unke naam rakhna madad karta hai.

- **Kaam 1: OR banao.** Har stretch `l..r` ka 1 OR hai. `n(n + 1)/2` stretches hain.
- **Kaam 2: alag walon ko gino.** Bahut se stretches ek OR share karte hain. Sample 1 me 21 stretches sirf 12 codes dete hain.

**OR report ke saath kya karta hai?** `x | y` me har us bit me 1 hai jo `x` me ya `y` me ya dono me 1 hai. Kahani me 2 dinon ki report har wo pest likhti hai jo kisi bhi din dikha. To stretch me ek din jodne se report me pests jud sakte hain, par kabhi hat nahi sakte. Poori problem ki sabse zaroori baat yahi hai:

- **Baat 1: lamba stretch chhote stretch ka har bit apne andar rakhta hai.** Agar `l' ≤ l ≤ r ≤ r'`, to `l'..r'` ka OR `l..r` ke OR ka har bit rakhta hai.
- **Baat 2: to OR sirf badh sakta hai, number ke roop me bhi.** Bits jodne se number kabhi chhota nahi hota. Code 0 wala din kuch nahi badalta, aur jis din ke saare pests pehle se report me hain wo din bhi kuch nahi badalta.

> **Note:** Interview me pehle chhote shabd tay karo: "Kya 1 din ka stretch ginta hai? Kya code 0 report ginta hai?" Yahan dono jawab haan hain. 1 din ka stretch bhi stretch hai, aur agar kisi din ka code 0 hai, to 0 ek asli report code hai: "koi pest nahi". Inme se koi bhi chhoot jaaye to jawab 1 ya zyada se badal jaata hai, aur code zyaadatar tests par sahi dikhta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> produce the ORs of all stretches without walking all n(n + 1)/2 of them -> count the different ones -> print 1 number
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.** Akela din bhi chalega; tab 1 stretch hai.
- Code kitna bada? **0 se 2^30 - 1 tak, yaani 1073741823.** 30 bits, bit 0 se 29.
- Kya code 0 ho sakta hai? **Haan:** wo din jab koi pest nahi dikha.
- Kya codes repeat ho sakte hain? **Haan,** aur asli diaries me ye hamesha hota hai.
- Kya codes me koi kram hai? **Nahi.** Koi bhi code kisi bhi din aa sakta hai.

### Output ke sawaal

- Kitne numbers? **Theek 1:** alag report codes ki ginti.
- Kitna chhota ho sakta hai? **1,** jab har stretch ka OR ek hi ho, jaise jab har din ka code ek hi ho.
- Kitna bada ho sakta hai? Do limits lagti hain. Har OR `2^30` se neeche hai, to zyada se zyada `2^30` alag codes hain. Aur hum jald dekhenge ki har din par zyada se zyada 31 alag OR khatam hote hain, to zyada se zyada `31 · n` hain, `n = 2 · 10^5` ke liye lagbhag `6.2 · 10^6`. Dono 32-bit `int` me aate hain. Hamari limits par `31 · n` wali seema chhoti hai, `2^30` se bahut neeche. Hamare sabse ameer tests bhi, jinme har din 1 random ooncha bit hai, lagbhag `1.5 · 10^6` alag codes ke paas rehte hain. Stretches ki ginti, `n(n + 1)/2`, lagbhag `2 · 10^10` hai aur fit nahi hoti, par use hum kabhi print nahi karte.
- Kya 0 gina jaata hai? **Haan,** jab kisi stretch ka OR 0 ho, jo theek tab hota hai jab kisi din ka code 0 ho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `4 1 0 2 4 8` → `12`.

**Kyun ye example?** Isme code 0 wala ek din hai, aise codes hain jo overlap karte hain (4 do baar aata hai), aur ek aakhri din jo bilkul naya ooncha bit jodta hai. Itna chhota ki saare 21 stretches likh sakein, itna bada ki dikhe ki alag dinon par khatam hone wale stretches OR share karte hain.

**Example 2:** `1 0 2` → `4`.

**Kyun ye example?** Ye beech me shaant din wala sabse chhota case hai. OR hain `1`, `1 | 0 = 1`, `1 | 0 | 2 = 3`, `0`, `0 | 2 = 2`, `2`. Din 1 se shuru stretch din 2 par nahi badalta, aur din 3 par phir bhi badalta hai. Ise yaad rakho; ye ek lalchane wale shortcut ko todta hai.

**Example 3:** `6 6 6` → `1`.

**Kyun ye example?** Har stretch ka OR 6 hai. Ye check karta hai ki hum values gin rahe hain, stretches nahi aur "har din ki values" nahi: 6 stretches, 3 end din, 1 jawab.

**Example 4:** `1 2 4 8 16 32` → `21`.

**Kyun ye example?** Ye doosra chhor hai. Har din ka apna bit hai, to `l..r` ka OR bit `l - 1` se `r - 1` tak bits ka ek block hai, aur koi 2 stretches OR share nahi karte. Saare `6 · 7 / 2 = 21` stretches alag codes dete hain.

Chalo index 0 se shuru karke Example 1 seedhe tareeke se hal karte hain. Codes ko 0-based likhte hain, `a[0..5] = 4 1 0 2 4 8`, har start `l` lete hain, aur stretch ko running OR ke saath daayein badhaate hain.

- `l = 0`: `4`, phir `4 | 1 = 5`, `5 | 0 = 5`, `5 | 2 = 7`, `7 | 4 = 7`, `7 | 8 = 15`. Naye codes: 4, 5, 7, 15.
- `l = 1`: `1`, `1 | 0 = 1`, `1 | 2 = 3`, `3 | 4 = 7`, `7 | 8 = 15`. Naye codes: 1, 3.
- `l = 2`: `0`, `0 | 2 = 2`, `2 | 4 = 6`, `6 | 8 = 14`. Naye codes: 0, 2, 6, 14.
- `l = 3`: `2`, `2 | 4 = 6`, `6 | 8 = 14`. Kuch naya nahi.
- `l = 4`: `4`, `4 | 8 = 12`. Naya code: 12.
- `l = 5`: `8`. Naya code: 8.

Isse `4 + 2 + 4 + 0 + 1 + 1 = 12` alag codes bante hain, aur 21 stretches dekhe gaye.

Ab unhi stretches ko ulti taraf se dekhte hain: **end** din `r` ke hisaab se group karke, start ko baayein le jaate hue.

| end r | code a[r] | ORs of r..r, r - 1..r, ..., 0..r | different ORs |
|---|---|---|---|
| 0 | 4 | 4 | 4 |
| 1 | 1 | 1, 5 | 1, 5 |
| 2 | 0 | 0, 1, 5 | 0, 1, 5 |
| 3 | 2 | 2, 2, 3, 7 | 2, 3, 7 |
| 4 | 4 | 4, 6, 6, 7, 7 | 4, 6, 7 |
| 5 | 8 | 8, 12, 14, 14, 15, 15 | 8, 12, 14, 15 |

Observations:

- **Tay end ke liye, start baayein jaane par OR sirf badhte hain.** Ye phir Baat 1 hai. Har row me list non-decreasing hai.
- **Ye bahut repeat hote hain.** Row 4 me 5 stretches hain par sirf 3 alag OR. Row 5 me 6 stretches aur 4 OR.
- **Har badlaav kam se kam 1 bit jodta hai.** Jab OR badalta hai, wo ek naya bit paata hai aur saare purane rakhta hai. `2^30` se neeche ke code me zyada se zyada 30 bits hain. To start baayein jaane par OR zyada se zyada 30 baar badal sakta hai, aur **kisi bhi din par zyada se zyada 31 alag OR khatam hote hain**: pehla, plus zyada se zyada 30 badlaav.
- **Har row upar wali row se aati hai.** `r` par khatam hone wala stretch ya to akela din `r` hai, ya `r - 1` par khatam hone wala stretch jisme din `r` juda. To `r` par khatam hone wale OR hain `a[r]` aur har `x | a[r]`, jahan `x` `r - 1` par khatam hone wala OR hai. Dekho: row 5 hai `8`, phir row 4 ke alag OR se `4 | 8 = 12`, `6 | 8 = 14`, `7 | 8 = 15`.
- **Alag din OR share karte hain.** 7 din 3 aur din 4 dono par khatam hota hai; 5 din 1 aur din 2 par. To hume poori diary par 1 set chahiye, har din ki ginti nahi.

**Pehle ek galat raasta.** Brute force zyaadatar samay un kadmon par lagata hai jo kuch nahi badalte, jaise `7 | 4 = 7`. Ek lalchane wala shortcut: "har start se stretch ko tab tak badhao jab tak OR badalta rahe, aur pehle us din par ruk jao jo koi naya bit na jode". Ye surakshit lagta hai, kyunki OR zyada se zyada 30 baar badal sakta hai. Ise Example 2, `1 0 2`, par aazmao. Din 1 se OR 1 hai, phir `1 | 0 = 1` kuch nahi jodta, to hum ruk jaate hain. **Lekin ye galat jawab hai!** Din 3 phir bhi bit 1 jodta aur `1 | 0 | 2 = 3` deta, aur koi doosra stretch 3 nahi banata. Shortcut 4 ki jagah 3 print karta hai. Sample 1 par yahi shortcut 12 ki jagah 9 print karta hai: start `l = 0` se wo `5 | 0 = 5` par ruk jaata hai aur us start se 7 aur 15 kabhi nahi dekhta, aur `l = 1` se wo `1 | 0 = 1` par ruk jaata hai. **Seekh: "OR zyada se zyada 30 baar badal sakta hai" ka matlab ye nahi ki badlaav ek ke baad ek aate hain. Unke beech shaant din baith sakte hain. Shaant dinon ko surakshit chhodne ke liye hume pata hona chahiye ki agla badlaav kahan hai, ye andaaza nahi ki koi nahi hai.**

**Ek doosra galat raasta.** Humne paaya ki har din par zyada se zyada 31 alag OR khatam hote hain, aur har row upar wali row se aati hai. To: "row rakho, aur har din uska size jawab me jodo". Example 3, `6 6 6`, par har row bas `6` hai, aur plan `1 + 1 + 1 = 3` print karta hai. **Lekin ye galat jawab hai!** Jawab 1 hai. Sample 1 par ye 12 ki jagah `1 + 2 + 3 + 3 + 3 + 4 = 16` print karta hai, kyunki 5 din 1 aur 2 par gina jaata hai, 1 din 1 aur 2 par, 7 din 3 aur 4 par, aur 4 din 0 aur 4 par. **Seekh: "har group ke andar alag" ka matlab "saare groups me alag" nahi. Jab ek hi value kai groups se aa sakti ho, to ginne se pehle values ko 1 set me ikattha karo.**

### Brute force

Har start, har end, 1 set:

```
seen = empty set
for l = 0 .. n - 1:
    acc = 0
    for r = l .. n - 1:
        acc = acc | a[r]
        add acc to seen
print size of seen
```

Ye saaf taur par sahi hai: jab `acc` joda jaata hai to wo theek `a[l..r]` ka OR hai, har stretch ek baar dekha jaata hai, aur set har value ek baar rakhta hai. Ye 0, repeats aur 1 din ke stretches bina kisi khaas dekhbhaal ke sambhalta hai.

Ye kitna dheema hai? Ye `n(n + 1)/2` set insertions karta hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` hain, aur hash set insertion 1 simple step se kahin mehenga hai. 1-step wale version ko bhi 20 second lagte. Hamara `unordered_set` wala C++ version 1.4 · 10^5 dinon aur 2 · 10^5 dinon par 10 second se zyada chalta hai, 1 second ki limit ke saamne. Chhote tests par ye achha checker hai: 1500 din lagbhag `1.1 · 10^6` stretches banate hain.

Barbaadi kahan hai? Table phir dekho. Row 4 me 5 stretches hain par 3 values, aur brute force saare 5 ki keemat chukata hai. `n` badhne par har row me `n` tak stretches hain par zyada se zyada 31 values. Brute force har stretch par kaam karta hai; hum **har row ki har value** par kaam chahte hain.

### Optimal

**Idea: har end din `r` ke liye sirf `r` par khatam hone wale stretches ke alag OR ki list rakho.** Ise `cur` kaho. Observations se isme zyada se zyada 31 values hain, aur ise din `r - 1` ki list se banaya ja sakta hai.

**Kadam 1: update.** Maan lo `v = a[r]`. `r` par khatam hone wale stretches hain:

- 1 din ka stretch `r..r`, OR `v` ke saath;
- pichhle din par khatam hone wale har stretch `l..r - 1` ke liye, stretch `l..r`, OR `(OR of l..r - 1) | v` ke saath.

`l..r - 1` ka OR purani list ki koi value `x` hai, aur purani list ki har value kisi stretch se aati hai. To nayi values theek `v` aur purani list ke har `x` ke liye `x | v` hain. Ek hi `x` wale alag stretches ek hi `x | v` dete hain, to alag values par kaam karne se kuch nahi khota.

**Kadam 2: list ko sorted aur bina repeats ke rakho, muft me.** Purani list ko start ke baayein jaane ke kram me rakho, jo chhote se bade ki taraf hai. Tab usi kram me nayi list hai `v`, `x[0] | v`, `x[1] | v`, ... Kya ye abhi bhi sorted hai? Har purani value me usse pichhli value ke saare bits hain, to `v` ke saath OR ke baad bhi har nayi value me pichhli ke saare bits hain. Jis value me doosri value ke saare bits hon wo kam se kam utni badi hai. To nayi list non-decreasing hai, aur **barabar values agal-bagal hain**. Repeats hatane ke liye hum har nayi value ko sirf aakhri rakhi value se milaate hain:

```
nxt = [v]
for x in cur:
    y = x | v
    if y != last value in nxt: append y to nxt
cur = nxt
```

Loop ke andar na set, na sort: har value par 1 tulna.

**`x` se nahi, aakhri rakhi value se kyun milaayein?** Ye 2 tests alag sawaal poochhte hain. `y == x` poochhta hai "kya din `r` ne is stretch me koi bit joda?"; `y == last kept` poochhta hai "kya ye OR nayi list me pehle se hai?". Sirf doosra repeats hataata hai. Inhe milaana jaldi galat hota hai. Sample 1 me din 3 par purani list `[0, 1, 5]` hai aur `v = 2`. Nayi list `2` se shuru hoti hai; phir `0 | 2 = 2` apne `x = 0` se alag hai, to `x` se test use rakh leta hai, aur list repeat ke saath `[2, 2, 3, 7]` ban jaati hai. Repeats din-ba-din jamaa hote hain, list 31 values paar kar jaati hai, aur 31 slots ka fixed array overflow ho jaata hai. `x` se test `7 | 4 = 7` jaisi value bhi phenk deta jo aaj khatam hone wale stretch ka asli OR hai. Is code me `y != x` test sirf ek alag kaam me aata hai: C++ aur Java ise us value ko ikattha karna chhodne ke liye use karte hain jo kal hi ikatthi ho chuki thi, ye tay karne ke liye kabhi nahi ki list me kya jaaye.

**Kadam 3: ginti.** Har stretch ka har OR uske end din ki list me dikhta hai. To har list ki har value 1 set `seen` me daalo, aur jawab `seen` ka size hai.

**`cur` me zyada se zyada 31 values kyun?** `cur` ki values, kram me, alag hain, aur har ek me pichhli ke saare bits hain. 2 alag values jahan ek me doosri ke saare bits hain: badi wali me kam se kam 1 bit zyada hai. To list ke saath bit counts strictly badhte hain. Wo `v` ke bit count se shuru hote hain, jo kam se kam 0 hai, aur kabhi 30 se aage nahi ja sakte. To zyada se zyada 31 values hain. "Har badlaav par kam se kam 1 naya bit" wala yahi tark wajah hai ki brute-force rows me itne repeats the.

**Kya list me sach me 31 values ho sakti hain?** Haan. 31 din lo codes `2^29, 2^28, ..., 2^1, 2^0, 0` ke saath: har din 1 bit, sabse oonche se neeche ki taraf, aur phir ek shaant din. Aakhri din list `0` (akela shaant din) se shuru hoti hai, phir `1`, `3`, `7`, `15`, aur aage, har baar 1 bit zyada, poori diary ke liye `2^30 - 1` tak. Ye 31 alag values hain. To 31 ki seema tak pahuncha jaata hai, aur code ko uske liye jagah chhodni chahiye: lists ke liye Java aur C arrays me theek 31 slots hain.

**Har bit ke aakhri din wali tasveer.** List chhoti kyun hai, ye dekhne ka ek aur tareeka. End `r` tay karo, aur har bit `b` ke liye `last[b]` wo sabse baad wala din lo, `r` par ya usse pehle, jiske code me bit `b` hai. Stretch `l..r` me bit `b` theek tab hai jab `last[b] ≥ l`. To start `l` baayein jaate hue, bit `b` us pal on hota hai jab `l` `last[b]` ko paar karta hai, aur on rehta hai. OR sirf `last[b]` wale dinon par badalta hai, aur wo zyada se zyada 30 hain. Sample 1 me `r = 5` par aakhri din hain: bit 3 din 5 par, bit 2 din 4 par, bit 1 din 3 par, bit 0 din 1 par. Din 5 se baayein jaate hue OR 8 hai, phir din 4 se 12, din 3 se 14, aur din 1 se 15. Ye theek din 5 ki list ki 4 values hain.

Chalo Sample 1 ko is niyam se chalaate hain. `seen` khaali shuru hota hai.

- Din 0, `v = 4`: `cur = [4]`. `seen` = {4}, size 1.
- Din 1, `v = 1`: `1` se shuru; phir `4 | 1 = 5`. `cur = [1, 5]`. `seen` = {1, 4, 5}, size 3.
- Din 2, `v = 0`: `0` se shuru; `1 | 0 = 1`, naya; `5 | 0 = 5`, naya. `cur = [0, 1, 5]`. `seen` me 0 juda: size 4.
- Din 3, `v = 2`: `2` se shuru; `0 | 2 = 2` aakhri value ke barabar, chhod do; `1 | 2 = 3`; `5 | 2 = 7`. `cur = [2, 3, 7]`. `seen` me 2, 3, 7 jude: size 7.
- Din 4, `v = 4`: `4` se shuru; `2 | 4 = 6`; `3 | 4 = 7`; `7 | 4 = 7`, chhod do. `cur = [4, 6, 7]`. `seen` me 6 juda: size 8.
- Din 5, `v = 8`: `8` se shuru; `4 | 8 = 12`; `6 | 8 = 14`; `7 | 8 = 15`. `cur = [8, 12, 14, 15]`. `seen` me 8, 12, 14, 15 jude: size 12.

Jawab 12 hai, jaisa brute force ne paaya. Dekho lists kitni chhoti hain: kabhi 4 values se zyada nahi, jabki brute force har end din par 6 stretches tak chala. 30-bit codes ke saath lists 31 ya usse neeche rehti hain, tab bhi jab rows me `2 · 10^5` stretches hon.

Aur Example 2, `1 0 2`, wo case jisne "kuch na badle to ruko" shortcut toda: din 0 deta hai `[1]`; din 1 deta hai `[0, 1]`; din 2 deta hai `2`, phir `0 | 2 = 2` (chhoda), phir `1 | 2 = 3`, to `[2, 3]`. Value 3 aati hai, kyunki din 1 ki list stretch `1 | 0 = 1` ab bhi rakhti hai, chahe din 1 ne usme kuch na joda ho. Kuch chhoota nahi: list har alag OR rakhti hai, shaant din ho ya na ho. Jawab {0, 1, 2, 3} ka size hai, yaani 4.

> **Note:** Update ko nayi list `v` se shuru karni chahiye, akele din `r` ka stretch, badhaayi gayi values se pehle. Ise bhoolo to list kabhi nahi badhti: wo `[a[0]]` se shuru hoti hai aur 1 value lambi rehti hai, din 0 se `r` ka OR, to code sirf prefixes ginta hai. `v` ko pehle rakhne se list sorted bhi rehti hai, kyunki `v` me kisi bhi `x | v` se zyada bits nahi.

**C++.**

```cpp
vector<int> all;        // every OR found, each one at least once
vector<int> cur, nxt;   // the different ORs of the stretches that end at day r, smallest first
for (int r = 0; r < n; r++) {
    int v = a[r];
    nxt.clear();
    nxt.push_back(v);   // the stretch of day r alone
    all.push_back(v);
    for (int x : cur) {
        int y = x | v;   // a stretch that ended at day r - 1, now 1 day longer
        if (y == nxt.back()) continue;
        nxt.push_back(y);
        if (y != x) all.push_back(y);   // y == x is already in all from day r - 1
    }
    swap(cur, nxt);
}
sort(all.begin(), all.end());
long long different = unique(all.begin(), all.end()) - all.begin();
```

Hash set ki jagah C++ code values ko ek vector me ikattha karta hai aur ant me `sort` aur `unique` se alag walon ko ginta hai. Ye un values ko bhi chhod deta hai jo pata hai ki pehle se ikatthi hain: agar `x | v == x`, to value `x` din `r - 1` ki list me thi, to tab ikatthi ho chuki. Isse vector chhota rehta hai; sabse bure case me isme zyada se zyada `31 · n` values hain, aur zyaadatar inputs par bahut kam.

**Java.**

```java
int[] all = new int[31 * n];   // every OR found, each one at least once; at most 31 new per day
int total = 0;
int[] cur = new int[31], nxt = new int[31];   // the different ORs ending at day r, smallest first
int curLen = 0;
for (int r = 0; r < n; r++) {
    int v = a[r];
    int nxtLen = 0;
    nxt[nxtLen++] = v;   // the stretch of day r alone
    all[total++] = v;
    for (int k = 0; k < curLen; k++) {
        int y = cur[k] | v;   // a stretch that ended at day r - 1, now 1 day longer
        if (y == nxt[nxtLen - 1]) continue;
        nxt[nxtLen++] = y;
        if (y != cur[k]) all[total++] = y;   // y == cur[k] is already in all from day r - 1
    }
    int[] t = cur; cur = nxt; nxt = t;
    curLen = nxtLen;
}
Arrays.sort(all, 0, total);
```

Java lists ke liye 31 ke 2 fixed arrays use karta hai aur unhe swap karta hai, to loop ke andar koi object nahi banta. Sort ke baad ek pass un positions `k` ko ginta hai jahan `all[k] != all[k - 1]`. `HashSet<Integer>` bhi chalta, par wo laakhon values ko box karta hai aur kai guna dheema hai.

**Ye sahi kyun hai?** `r` par induction se, din `r` ke baad list `cur` theek `r` par khatam hone wale stretches ke alag OR rakhti hai. `r = 0` ke liye ye `[a[0]]` hai, akela stretch. Step ke liye, Kadam 1 dikhata hai ki nayi values theek `v` aur saare `x | v` hain, aur Kadam 2 dikhata hai ki pichhli ke barabar value chhodna theek repeats hataata hai. Har stretch kisi din khatam hota hai, to har stretch ka har OR kisi list me hai, aur har list value ek asli stretch ka OR hai. To saari list values ka set theek report codes ka set hai, aur uska size jawab hai.

**Dekhne ka doosra tareeka: har bit kis agle din aata hai.** Ek start `l` tay karo. `l..r` ka OR sirf us din badalta hai jahan koi bit `l` par ya uske baad pehli baar aata hai. Agar `next[b]` `l` par ya uske baad bit `b` wala pehla din hai, to OR sirf zyada se zyada 30 dinon `next[b]` par badalta hai. Un dinon ko sort karo, us kram me bits ka OR karo, aur `l` se shuru hone wala har alag OR mil jaata hai, phir zyada se zyada 31. Ye "kuch na badle to ruko" idea ka sahi roop hai: andaaza lagane ki jagah ki koi badlaav nahi aayega, ye seedha agle badlaav par koodta hai. Saare starts ke liye `next` daayein se baayein O(30 · n) me banta hai, aur har start par 30 din sort karne se `log 30` ka factor judta hai. Ye chalta hai, par har end din ki list likhne me chhoti hai aur har din kuch sort nahi karti, isliye hum wahi use karte hain.

**Complexity ke dabbe.** Brute force O(n^2) hai. Kya sorting madad karegi? Sort karne ko kuch nahi: stretches ko din ke kram me rehna hai. Binary search? Tay end ke liye OR start me monotone hai, to har badlaav ke liye binary search kar sakte ho, par phir bhi range ka OR jaldi chahiye (sparse table ya per-bit prefix counts). Har end din ki list saade arrays ke saath har din O(31) hai, to lists banane ka poora kaam O(31 · n) hai, plus alag values ginne ki keemat: `m ≤ 31 · n` ikatthi values sort karne ke liye O(m log m), ya hash set ke saath expected O(m).

## Code likho

Agar update ka niyam saaf hai, to loop 8 lines ka hai. Pehle sanity checks:

- Kya har nayi list `v = a[r]` se, 1 din ke stretch se, shuru hoti hai?
- Kya purani list chhote se bade ki taraf padhi jaati hai, taaki nayi bhi sorted nikle?
- Kya repeat **aakhri rakhi** value se milaakar chhoda jaata hai, purane `x` se nahi?
- Kya har value poori diary ke 1 set me daali jaati hai, har din alag nahi gini jaati?
- Kya purani list nayi poori banne ke baad hi badli jaati hai?
- Kya code 0 baaki codes ki tarah chalta hai, kahin bhi "0 matlab khaali" ke bina?
- Kya jawab set ka size hai, stretches ki ginti ya list sizes ka jod nahi?

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 chhote codes hain, ya 1.4 · 10^5 codes jinme har ek me 1 ooncha bit hai, lagbhag 830 KB input. Hamesha ki tarah C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class. Output 1 number hai.

**Memory ke baare me.** Lists chhoti hain, par ikatthi values nahi: `31 · n` tak, lagbhag `6.2 · 10^6` integers, 32-bit `int` ke roop me 25 MB. Ye 256 MB ke andar aaraam se hai. Python ya JavaScript me unhi values ka hash set zyada leta hai, par hamare tests me alag values ki ginti lagbhag `1.5 · 10^6` se neeche rehti hai, jo aaraam ka hai.

**Brute force ke saamne test karo.** `n` 10 tak aur codes 15 tak ki random diaries banao, list wala tareeka aur brute force chalao, aur pehle fark par ruk jao. 15 tak ke codes bahut zeros, bahut repeats aur bahut shaant din dete hain, jahan galat ideas toot-te hain. "Kuch na badle to ruko" shortcut kuch hi koshishon me fail hota hai, aur "list sizes jodo" bhi. List ki shuruaat me bhoola hua `v` lagbhag har input par fail hota hai.

[[code-tabs]]

5 references sab abhi ke din par khatam hone wale alag OR ki list rakhte hain aur har value par 1 tulna se agli banaate hain. Python ek Python `set` rakhta hai aur har din ek baar `seen.update(cur)` bulaata hai; sabse bure case me ye har din lagbhag 31 set operations hain, hamare sabse bade tests par ek second se kam. C++ aur Java sirf nayi values ek array me ikattha karte hain, phir sort karke ginte hain. C bhi yahi karta hai, par ek chhote radix sort se sort karta hai, 15 bits ke 2 passes, jo laakhon values par `qsort` se kai guna tez hai, aur numbers ek chhote `getchar` loop se padhta hai. JavaScript `Set` use karta hai; uska `|` 32-bit integers par chalta hai, jo `2^30` se neeche ke codes ke liye exact hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum har din ka code, wahan khatam hone wale alag OR ki list, aur ab tak mile alag codes ki ginti dekhte hain.

[[visual:pest-reports-dry-run]]

Lists hain `[4]`, `[1, 5]`, `[0, 1, 5]`, `[2, 3, 7]`, `[4, 6, 7]` aur `[8, 12, 14, 15]`, aur ginti 1, 3, 4, 7, 8, 12 badhti hai. Code 12 print karta hai.

**Time complexity:** saari lists banane me O(31 · n), kyunki har list me zyada se zyada 31 values hain aur har value O(1) ki hai. Alag values ginne me sort aur unique ke saath O(m log m), jahan `m ≤ 31 · n`, ya hash set ke saath expected O(m). `n = 2 · 10^5` ke liye ye zyada se zyada lagbhag `6.2 · 10^6` list steps hain, brute force ke lagbhag `2 · 10^10` set insertions ke saamne.

**Space complexity:** 2 lists ke liye O(31), plus ikatthi values ya set ke liye O(m).

Dilchasp observations:

- **"OR sirf badhta hai" lambi list ko chhota bana deta hai.** Tay end ke `n` tak stretches hain par zyada se zyada 31 alag OR. Yahi AND ke liye sach hai (wo sirf bits khota hai) aur GCD ke liye (wo sirf ghatta hai, aur har badlaav use kam se kam aadha karta hai, to `2^30` se neeche lagbhag 30 values tak).
- **Shaant din ant nahi hain.** OR kai din tak wahi reh sakta hai aur phir badal sakta hai. Jo bhi shortcut pehle shaant din par rukta hai wo galat hai.
- **Muft me sorted.** Kyunki list ki har value me pichhli ke saare bits hain, poori list ka 1 code ke saath OR use sorted rakhta hai, aur repeats agal-bagal aa jaate hain.
- **Groups ke paar alag ke liye 1 set chahiye.** Lists ek din ke andar alag hain, par ek hi code kai dinon par khatam ho sakta hai.
- **Ye end din par ek chhota dynamic programme hai.** Din `r` ki state wahan khatam hone wale OR ki list hai, aur din `r` ki state sirf din `r - 1` ki state aur code `a[r]` se banti hai. "Yahan kya khatam hota hai, 1 kadam pehle khatam hue se bana" wala yahi pattern stretch ki bahut si problems hal karta hai, yahan khatam hone wale sabse achhe jod se lekar yahan khatam hone wali sabse lambi run tak.
- **Jawab zyada se zyada `31 · n` hai, ek mazboot seema.** Lagbhag `2 · 10^10` stretches hone par bhi alag OR ki ginti sirf laakhon me hai.

Humne kaise test kiya:

- Brute force, har stretch ek set me, ne har chhota test check kiya.
- Sample 2, 4 din ka test `1 0 0 2` aur sparse tests (aadhe din 0, baaki 1 random bit) "OR badalna band ho to ruko" shortcut pakadte hain.
- Sample 3, wo tests jahan har din ka code ek hi hai, aur dohraata `1 2 1 2 1 2` "har din list sizes jodo" pakadte hain.
- Lagbhag har test wo list pakadta hai jo kabhi `v` se shuru nahi hoti.
- Saari-zero diaries aur codes ke beech zeros wali diaries check karti hain ki 0 report code gina jaaye.
- `1 2 4 8 16 32`, jahan har stretch alag hai, aur har din 1 bit wale tests jinme lagbhag `1.5 · 10^6` tak alag codes hain, sabse bade jawab check karte hain.
- Codes 0 aur `2^30 - 1` wale `n = 1` tests, aur sirf bit 29 wala code sirf bit 0 wale code ke paas, range ke kinaare check karte hain.
- 2 · 10^5 din, 1.4 · 10^5 din aur poore 30-bit codes ke 75000 din O(n^2) brute force pakadte hain.

Aam galtiyan:

- Har list ki shuruaat me 1 din ka stretch bhoolna.
- Stretch ko us pehle din par rokna jo koi naya bit na jode.
- Saare dinon par alag values ginne ki jagah list sizes jodna.
- Nayi value ko aakhri rakhi value ki jagah purane `x` se milaana, jo repeats rakhta hai.
- Array me 0 ko "khaali slot" maanna, to asli code 0 kho jaata hai.
- Debugging me stretches (`n(n + 1)/2`) ko 32-bit `int` me ginna; wo number lagbhag 65000 din par `2^31 - 1` paar karta hai.

Is chapter ki judi problems: `or-sum-of-stretches` (saare stretches ke OR ka jod, bit-ba-bit gina hua), `shortest-stretch-or-at-least-k` (wahi "yahan khatam hone wale OR" idea, par ab hume sabse chhota stretch chahiye jiska OR `k` tak pahunche) aur `best-and-of-k-picks` (oonche bit se greedy).

Interview follow-ups:

- **Agar sawaal OR ki jagah AND ka ho?** Wahi tareeka chalta hai: stretch badhne par uska AND sirf bits khota hai, to har din par zyada se zyada 31 alag AND khatam hote hain. Nayi list `v` aur har purane `x` ke liye `x & v` hai, aur wo bade se chhote ki taraf sorted nikalti hai.
- **Agar batana ho ki har code kitne stretches dete hain?** List me har value ke saath ek count rakho: jab 2 values milkar 1 banein, unke counts jodo. Ek din ki list ke counts `r + 1` tak judte hain, wahan khatam hone wale stretches ki ginti. Har code ke counts ek hash map me jodo, 64 bits me.
  Sample 1 me din 5 ki list counts rakhti: `8` ek baar (stretch 5..5), `12` ek baar (4..5), `14` do baar (3..5 aur 2..5), aur `15` do baar (1..5 aur 0..5), jo din 5 par khatam hone wale 6 stretches tak judte hain, jaisa hona chahiye. Milaap usi jagah hote hain jahan abhi hum repeats chhodte hain; farak bas itna hai ki value phenkne ki jagah hum counts jodte hain.
- **Agar sirf kam se kam `L` lambaai wale stretches ginein?** Har value ke saath wo sabse chhota start rakho jo use deta hai (sabse baayein wala stretch). Value tab ginti hai jab uska stretch kam se kam `L` lamba ho sake, yaani jab uska sabse baayein start zyada se zyada `r - L + 1` ho.
- **Agar codes 64-bit hon?** Tab har list me 65 values tak, aur har jagah `long long` / `long`. Proof nahi badalta.
- **Agar diary badle, ek-ek din ke updates ke saath, aur beech me sawaal aayein?** Tab har baad wale din ki list badal sakti hai. Ek segment tree jahan har node apne prefixes aur suffixes ke OR rakhta hai (har ek zyada se zyada 31) 2 halves ko jod sakta hai, jo kathin data-structure problems ki shuruaat hai.

**Revision card:** har end din ke liye wahan khatam hone wale alag OR rakho (zyada se zyada 31); nayi list = `a[r]`, phir har purane `x` ke liye `x | a[r]`, aakhri rakhi ke barabar value chhod kar; har value 1 set me daalo; uska size print karo; O(31 · n).

**Jab range badhne par koi value sirf bits paati ho, to wo utni hi baar badal sakti hai jitne bits hain: har end ke liye kuch alag values rakho, bahut se stretches nahi.**
