## Samasya

**Ek robot moves ki ek string ko hamesha repeat karta hai. `q` step counts `k` (10^18 tak) me se har ek ke baad uska cell print karo, aur wo pehla moment jab wo dock cell par khada ho, ya -1 agar kabhi nahi.**

```
Input:
3 5
RRU
0
1
4
7
1000000000000000000
6 3

Output:
0 0
1 0
3 1
5 2
666666666666666667 333333333333333333
9
```

Robot `(0, 0)` se shuru karta hai. String `RRU` use right, right, up le jaati hai, aur phir string dobara shuru hoti hai. 0 steps ke baad wo abhi bhi ghar par hai. 1 step ke baad wo `(1, 0)` par hai. 4 steps ke baad wo 1 poora pass kar chuka hai, jo use `(2, 1)` se khiskata hai, aur 1 aur letter `R`, to wo `(3, 1)` par khada hai. 10^18 steps ke baad wo 333333333333333333 poore passes aur 1 aur letter kar chuka hai. Dock `(6, 3)` theek 3 passes ke baad pahunchta hai, time 9 par.

Ye ek simulation problem hai jisme seedha simulation bahut zyada slow hai. Statement hume har step par kya hota hai theek-theek batata hai. Hamara kaam hai wahi matlab rakhna, par repeat hone wale hisse ke upar se jump karna. Hum dekhenge ki string ka ek poora pass repetition ki unit hai, aur poori problem 1 pass aur passes ki ginti ke andar rehti hai.

## Samasya samjho

Seedha code par mat kudo. Pehle statement ke rules ko ek checklist ki tarah likhte hain. Neeche ki har line wo cheez hai jo code ko sahi karni hai.

1. Robot time 0 par cell `(0, 0)` se shuru karta hai.
2. `U` `y` me 1 jodta hai, `D` `y` se 1 ghatata hai, `R` `x` me 1 jodta hai, aur `L` `x` se 1 ghatata hai.
3. Step 1 pehla letter chalata hai, step 2 doosra letter, aur aise hi aage. Aakhri letter ke baad, agla step phir se pehla letter chalata hai. To step `t` index `(t - 1) mod m` wala letter chalata hai, 0 se ginte hue.
4. Sawaal `k` `k` steps ke **baad** ka cell poochhta hai. `k = 0` matlab koi step nahi, to jawab `(0, 0)` hai.
5. Dock wala sawaal sabse chhota time `t ≥ 0` poochhta hai jab robot dock cell par ho. Time 0 bhi ginta hai: agar dock `(0, 0)` hai, to jawab 0 hai.
6. Agar robot kabhi dock par nahi khada hota, to -1 print karo.

> **Note:** Zyadatar off-by-one bugs rule 3 se aate hain. "Step `t`" 1 se ginta hai, par string ke indices 0 se. Rule ko ek baar `(t - 1) mod m` ki tarah likh lo, aur phir uske baare me dobara mat socho.

### Input ke baare me sawaal

- String kitni lambi hai? **1 se 10^5 letters tak.** String par ek loop theek hai. Har sawaal ke liye string par loop 10^5 · 2 · 10^4 = 2 · 10^9 steps hai, jo bahut slow hai.
- Kitne sawaal? **1 se 2 · 10^4 tak.** Har ek ka jawab lagbhag O(1) me dena hai.
- `k` kitna bada hai? **0 se 10^18 tak.** C++ me `long long` aur Java me `long` chahiye. 10^18 steps chalna sawaal se bahar hai: 10^9 simple steps bhi lagbhag ek second lete hain.
- Dock kitni door hai? **Har coordinate -10^12 aur 10^12 ke beech hai.** Wo bhi 64-bit value hai, aur jawab wala time bhi.

### Output ke baare me sawaal

- Kitni lines? **`q + 1`.** Pehle `q` lines me 2 numbers `x y`, phir 1 line me dock ka time.
- Ek coordinate kitna bada ho sakta hai? Sirf `L` se bani string ke 10^18 steps ke baad, robot `(-1000000000000000000, 0)` par hai. Wo abhi bhi signed 64-bit integer me aata hai, jiski limit lagbhag 9.2 · 10^18 hai.
- Kya output unique hai? **Haan.** Robot ka raasta string se tay hai, aur "sabse chhota time" ek hi number hai.

### State

Hume kya yaad rakhna hai? Poora raasta nahi. Hume chahiye:

- `px[i]` aur `py[i]`: pehle `i` letters ke baad ka cell, `i` 0 se `m` tak. To `px[0] = py[0] = 0`.
- `dx = px[m]` aur `dy = py[m]`: 1 poore pass ka shift.

Bas itna. Is editorial ka baaki hissa samjhata hai ki ye `2m + 2` numbers har sawaal ka jawab kyun dete hain.

## Hal tak pahuncho

Chhote cases haath se chalate hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, string `RRU`.

Prefix cells `(0, 0)`, `(1, 0)`, `(2, 0)` aur `(2, 1)` hain. To 1 pass robot ko `(2, 1)` se khiskata hai.

| `k` | poore passes | extra letters | cell |
|---|---|---|---|
| 0 | 0 | 0 | `(0, 0)` |
| 1 | 0 | 1 | `(1, 0)` |
| 4 | 1 | 1 | `(2, 1) + (1, 0) = (3, 1)` |
| 7 | 2 | 1 | `(4, 2) + (1, 0) = (5, 2)` |

**Kyun ye example?** Ye har jawab ke 2 hisse dikhata hai: poore passes aur extra letters. `k = 0` check karta hai ki "0 steps ke baad" matlab ghar. `k = 4` aur `k = 7` ka extra letter same hai, to unke cells me theek 1 pass ka fark hai. Aur `k = 10^18` kisi bhi walk se bahut aage hai.

**Example 2:** string `URDL`, dock `(1, 1)`.

Prefix cells `(0, 0)`, `(0, 1)`, `(1, 1)`, `(1, 0)` aur phir se `(0, 0)` hain. Ek poora pass robot ko wapas ghar le aata hai. To robot hamesha sirf 4 cells par jaata hai. 2 steps ke baad wo `(1, 1)` par hai, to dock ka time 2 hai. 5 steps ke baad wo `(0, 1)` par hai. Aur kyunki 10^18 4 ka multiple hai, 10^18 steps ke baad wo phir ghar par hai.

**Kyun ye example?** Shift `(0, 0)` hai. Tab robot pehle pass ke cells kabhi nahi chhodta. Un 4 cells ke bahar ka dock kabhi nahi pahunchta, aur shift se divide karne wale har formula ko is case ko alag se sambhalna hoga.

**Example 3:** string `RLR`, dock `(-2, 0)`.

Prefix cells `(0, 0)`, `(1, 0)` aur `(0, 0)` hain, aur shift `(1, 0)` hai. Har pass robot ko 1 cell right le jaata hai. 2 · 10^12 steps ke baad wo 666666666666 passes aur 2 aur letters kar chuka hai, to wo `(666666666666, 0)` par hai. Dock `x = -2` par hai, har us cell ke left me jahan robot kabhi jaayega. Jawab -1 hai.

**Kyun ye example?** Dock robot ki line par hai, aur hisaab "lagbhag" kaam karta hai: prefix cell `(0, 0)` se dock theek -2 passes door hai. Negative passes matlab "start se 2 passes pehle", jo kabhi hua hi nahi. Jo solution sign check karna bhool jaata hai, wo negative time print karta hai.

**Example 4:** string `RRUL`, dock `(3, 2)`.

Prefix cells `(0, 0)`, `(1, 0)`, `(2, 0)` aur `(2, 1)` hain, aur shift `(1, 1)` hai. Robot dock tak 2 alag tareekon se pahunchta hai. Prefix 1 se, cell `(1, 0)`, use 2 passes chahiye: `(1, 0) + 2 · (1, 1) = (3, 2)`, time `2 · 4 + 1 = 9` par. Prefix 3 se, cell `(2, 1)`, use sirf 1 pass chahiye: `(2, 1) + (1, 1) = (3, 2)`, time `1 · 4 + 3 = 7` par. Jawab 7 hai.

**Kyun ye example?** Jo pehla prefix kaam karta hai wo sabse achha nahi hai. Hume har prefix check karna hai aur sabse chhota time rakhna hai.

Hum kya notice karte hain?

- **Raasta 1 pass ki copies se bana hai.** Har pass wahi path hai, shift `(dx, dy)` se khiska hua.
- **Koi bhi time `t` passes aur extra letters me toot-ta hai:** `t = j · m + i`, jahan `j = t / m` aur `i = t mod m`, to `0 ≤ i < m`.
- **Time `t` par cell `(px[i] + j · dx, py[i] + j · dy)` hai.** `j` poore passes `j` shifts jodte hain, aur `i` extra letters agle pass ki shuruaat hain.

### Brute force

Theek wahi karo jo statement kehta hai, 1 step at a time:

```
x = y = 0
for t = 0, 1, 2, ..., k - 1:
    apply letter s[t mod m] to (x, y)
print x, y
```

Dock ke liye, robot ko time 0 se chalao aur jab wo dock par khada ho tab ruko.

Ye sahi kyun hai? Ye khud statement hai. Step `t + 1` ka letter rule 3 se `s[t mod m]` hai.

Kitna fast hai? Ek sawaal `k` steps leta hai. `k = 10^18` ke saath, wo 10^18 steps hain. 10^9 steps per second par, ye lagbhag 30 saal hain. Ek bada sawaal hi ise bekaar bana deta hai.

Dock walk ki problem aur badi hai: agar robot kabhi dock tak nahi pahunchta, to ye kab rukega? Hume ek bound chahiye. Maan lo robot dock par time `t = j · m + i` par pahunchta hai, aur maan lo `dx` 0 nahi hai. Tab `x = px[i] + j · dx`, to `j · |dx| = |x - px[i]| ≤ |x| + m`, kyunki prefix cell ghar se zyada se zyada `m` steps door hai. Kyunki `|dx| ≥ 1`, hume milta hai `j ≤ |x| + m`. Jab `dy` 0 nahi hai to `y` ke saath bhi yahi hota hai. To agar dock kabhi bhi pahunchta hai, to wo time `(max(|x|, |y|) + m + 1) · m` se pehle pahunchta hai. Agar shift `(0, 0)` hai, robot sirf pehle `m` cells dobara jaata hai, to `m` steps kaafi hain.

Ye bound chhote tests ke liye ek sahi brute force banata hai. Hamara checker ise use karta hai: position sawaalon ke liye wo ginta hai ki har letter kitni baar chala, aur dock ke liye step by step chalta hai. Par 10^12 door ke dock aur `m = 10^5` ke liye, bound lagbhag 10^17 steps hai.

### Optimal

Hum 3 observations ko seedha use karte hain.

**Part 1: `k` steps ke baad ki position.** `k` ko poore passes aur extra letters me todo:

```
loops = k / m       (integer division)
r     = k mod m
cell  = (loops · dx + px[r], loops · dy + py[r])
```

Ye sahi kyun hai? Rule 3 se, steps `1` se `loops · m` tak string ko theek `loops` baar chalate hain, to wo robot ko `loops` shifts se khiskate hain. Steps `loops · m + 1` se `k` tak indices `0` se `r - 1` wale letters chalate hain, yaani naye pass ke pehle `r` letters. Wo robot ko `(px[r], py[r])` se khiskate hain. 2 moves jodne se cell milta hai.

Ab har sawaal O(1) leta hai: 1 division, 1 remainder, 2 multiplications aur 2 additions.

> **Note:** `px[r]` pehle `r` letters ke baad ka cell hai, to `px` me `m + 1` entries hain, `px[0] = 0` ke saath. Yahi "exclusive" prefix `k mod m = 0` ko kaam karwata hai: tab jawab `loops` shifts hai aur kuch nahi.

**Part 2: dock par pehli visit.** Har time `t ≥ 0` theek 1 pair ke liye `j · m + i` hai, jahan `j ≥ 0` aur `0 ≤ i < m`. To hum har `i` try karte hain, yaani string ka har prefix, aur poochhte hain: kya koi passes ki ginti `j ≥ 0` hai jiske saath

```
px[i] + j · dx = x    and    py[i] + j · dy = y ?
```

Maan lo `ox = x - px[i]` aur `oy = y - py[i]`, prefix cell se dock tak ka gap. Hume chahiye `j · dx = ox` aur `j · dy = oy`. 3 cases hain.

- **Shift `(0, 0)` hai.** Tab `j` se fark nahi padta. Prefix `j = 0` ke saath theek tab kaam karta hai jab gap `(0, 0)` ho.
- **`dx` 0 nahi hai.** Tab `j` tay hai: `j = ox / dx`. Ye poora number hona chahiye, to `ox mod dx` 0 hona chahiye. Ye kam se kam 0 hona chahiye. Aur ye doosre coordinate me bhi fit hona chahiye: `oy = j · dy`.
- **`dx` 0 hai par `dy` nahi.** Tab `ox` 0 hona chahiye, `oy mod dy` 0 hona chahiye, aur `j = oy / dy` kam se kam 0 hona chahiye.

Agar prefix `i` `j` passes ke saath kaam karta hai, to time `j · m + i` hai. Hum saare `i` par sabse chhota rakhte hain. Agar koi prefix kaam nahi karta, to jawab -1 hai.

Sabse chhota aisa time hi jawab kyun hai? Har time `t ≥ 0` theek 1 pair `(j, i)` se match hota hai, aur har `i` ke liye zyada se zyada 1 kaam karne wala `j` hai. To "jab robot dock par hai" wale times ki list theek wahi set hai jo hum compute karte hain, aur hum uska minimum lete hain.

Example 4 chalate hain, string `RRUL` shift `(1, 1)` aur dock `(3, 2)` ke saath:

| `i` | prefix cell | gap `(ox, oy)` | `j = ox / dx` | `oy = j · dy`? | time |
|---|---|---|---|---|---|
| 0 | `(0, 0)` | `(3, 2)` | 3 | 2 vs 3, nahi | - |
| 1 | `(1, 0)` | `(2, 2)` | 2 | 2 vs 2, haan | 9 |
| 2 | `(2, 0)` | `(1, 2)` | 1 | 2 vs 1, nahi | - |
| 3 | `(2, 1)` | `(1, 1)` | 1 | 1 vs 1, haan | 7 |

Sabse chhota time 7 hai.

**Pehle `j` compare kyun nahi karte?** 1 prefix ke andar, time `j` ke saath badhta hai. Alag prefixes me, chhota `j` hamesha jeet-ta hai, kyunki ek poora pass `m` steps hai aur `i` wala hissa `m` se chhota hai. To "sabse chhota `j`, phir sabse chhota `i`" wahi jawab deta hai jo "sabse chhota `j · m + i`". Time compute karke minimum lena simple hai aur kisi argument ki zaroorat nahi.

Hum check ko saaf naam wale chhote helper ki tarah likhte hain, `loopsTo(ox, oy, dx, dy)`, jo passes ki ginti ya -1 return karta hai. Tab main loop is sentence jaisa padhta hai: "har prefix try karo, sabse pehla time rakho".

**Jawab kitna bada ho sakta hai?** `dx` 0 na ho to `j ≤ |x| + m ≤ 10^12 + 10^5`, to `j · m + i` zyada se zyada lagbhag 10^17 hai. Ye 64 bits me aaram se aata hai. `dy` ke liye bhi yahi hai.

### Overflow ka trap: passes ek `int` me

`k` ek `long long` hai, to zyadatar log bina soche `k / m` likh dete hain. Par result jaata kahan hai?

```cpp
int loops = k / m;          // wrong
long long loops = k / m;    // right
```

`m = 3` aur `k = 10^18` ke saath, passes ki ginti 333333333333333333 hai. Ye 2147483647, sabse bade `int`, se bahut aage hai. C++ value ko chupchaap `int` me badalta hai aur sirf neeche ke 32 bits rakhta hai. Tab `loops * dx` bekaar number hai, aur printed cell bhi. Program crash nahi hota. Wo har bade `k` ke liye galat cell print karta hai.

Java me `int loops = k / m;` compile hi nahi hota, kyunki Java `long` ko chupchaap chhota karne se mana karta hai. Tumhe `(int)(k / m)` likhna padega. Wo cast review me aasani se dikhta hai, to Java me ye bug bahut kam hota hai. Dono languages me `loops`, `dx`, `dy`, prefix cells aur dock time 64-bit types me rakho.

> **Note:** Remainder `k mod m` `m` se chhota hai, to wo `int` me aata hai aur prefix arrays ka index ban sakta hai. Quotient `k / m` ki aisi koi limit nahi. Type chunne se pehle har variable ke liye poochho "ye value kitni badi ho sakti hai?", sirf input ke liye nahi.

Kya `loops · dx` khud safe hai? `|dx| ≤ m`, to `|loops · dx| ≤ (k / m) · m ≤ k ≤ 10^18`. `px[r]` jodna, jo zyada se zyada 10^5 hai, ise 9.2 · 10^18 se bahut neeche rakhta hai.

### Off-by-one ka trap: inclusive prefix

Prefix array banane ka ek aur natural tareeka "inclusive" hai: `pre[i]` = letters `0` se `i` tak ke baad ka cell. Isme `m` entries hain, aur `pre[m - 1]` shift hai. Agar hum phir `pre[r]` ko "`r` letters ke baad ka cell" padhte hain, to har jawab 1 letter zyada aage hai. `k = 4` aur string `RRU` ke liye ye `(3, 1)` ki jagah `(2, 1) + (2, 0) = (4, 1)` print karta hai. `k = 3` ke liye remainder 0 hai, jise kuch nahi jodna chahiye, par `pre[0]` pehle letter ke baad ka cell hai. To ye `(2, 1)` ki jagah `(2, 1) + (1, 0) = (3, 1)` print karta hai.

**Lekin ye galat jawab deta hai!** Sample 1 par ye `k = 0` ke liye `(1, 0)` print karta hai, ek aisa step jo robot ne kabhi liya hi nahi. Fix hai `m + 1` entries aur `px[0] = 0` wala exclusive prefix. Tab `px[r]` ka matlab hai "`r` letters ke baad", 0 se `m` tak har `r` ke liye.

### Sign ka trap: passes jo kabhi hue hi nahi

Example 3 me, prefix cell `(0, 0)` aur dock `(-2, 0)` me `(1, 0)` ke `-2` shifts ka fark hai. Division bina remainder ke `j = -2` deta hai. Agar hum condition `j ≥ 0` bhool jaate hain, to hum `-2 · 3 + 0 = -6` ka time maan lete hain. Tab best time negative ban jaata hai, jo statement kabhi allow nahi karta.

C++ aur Java me division zero ki taraf round karta hai, to `-3 / 2` `-1` hai aur `-3 % 2` `-1` hai. Yahan ye theek hai: hum sirf tab divide karte hain jab remainder 0 ho, aur tab division har language me exact hai. Python ka `//` neeche round karta hai, par phir se, exact division same jawab deta hai.

### Lalchane wale galat raaste

**Galat raasta 1: har step simulate karo.** Ye statement hai, shabd ba shabd, aur sahi hai. 1 bade sawaal ke liye ise 10^18 steps chahiye.

**Galat raasta 2: C++ me `int loops = k / m;`.** Quotient 10^18 / `m` tak pahunchta hai aur 32 bits me kat jaata hai. Har bada sawaal galat cell print karta hai.

**Galat raasta 3: inclusive prefix ko exclusive ki tarah padhna.** Har remainder 1 letter se galat hai, aur `k = 0` pe hi fail ho jaata hai.

**Galat raasta 4: `j ≥ 0` ka check nahi.** Robot ke drift ke "peeche" wala dock -1 ki jagah negative time deta hai.

**Galat raasta 5: sirf pehla pass check karo.** "Agar dock pehle pass par nahi hai, to kabhi nahi pahunchega" sirf tab sach hai jab shift `(0, 0)` ho. `RU` ke saath, dock `(3, 3)` theek 3 passes ke baad pahunchta hai, time 6 par.

**Galat raasta 6: kaam karne wale pehle prefix par ruk jao.** Example 4 dikhata hai ki prefix 1 time 9 deta hai, par prefix 3 deta hai 7.

## Code likho

Plan saaf hai. Pehle sanity checks:

- Kya `px` me `m + 1` entries hain, `px[0] = py[0] = 0` ke saath?
- Kya `k`, `loops`, `dx`, `dy`, coordinates aur dock time sab 64-bit hain?
- Kya remainder `k mod m` extra letters ki ginti ki tarah use hua hai, ek zyada nahi?
- Kya dock check shift `(0, 0)` ko kisi bhi division se pehle alag se sambhalta hai?
- Kya wo check karta hai ki division exact hai aur `j ≥ 0` hai?
- Kya wo saare prefixes par sabse chhota time rakhta hai, aur koi kaam na kare to -1 print karta hai?
- Kya saara output ek baar banakar end me print hota hai?

[[code-tabs]]

C++ aur Java code line by line match karte hain. Dono string par 1 loop me prefix arrays banate hain, har sawaal ka jawab 1 division aur 1 remainder se dete hain, aur har prefix ke liye helper `loopsTo` call karte hain. C++ output ko `string` me jamaa karta hai, aur Java `StringBuilder` me. Java har `k` ko `Long.parseLong` se padhta hai, kyunki 10^18 `int` me nahi aata.

JavaScript me `Number` sirf 2^53 tak exact hai, lagbhag 9 · 10^15. `k = 10^18` aur final coordinates usse aage hain, to reference `k` ko `BigInt(...)` se padhta hai aur passes ka hisaab `BigInt` me karta hai. Prefix cells chhote `Number` values rehte hain aur jodte waqt convert hote hain. Python ke integers kabhi overflow nahi hote, to uska code seedha formula hai. C har jagah `long long` aur `%lld` use karta hai.

## Jaancho aur seekho

Python reference ko ek chhote input par chalate hain: string `RRUL`, sawaal `k = 3` aur `k = 9`, aur dock `(3, 2)`.

[[visual:robot-loop-dry-run]]

`RRUL` ka shift `(1, 1)` hai. `k = 3` ke liye 0 passes aur 3 extra letters hain, to cell `(2, 1)` hai. `k = 9` ke liye 2 passes aur 1 extra letter hai, to cell `(2, 2) + (1, 0) = (3, 2)` hai. Phir dock loop 4 prefixes try karta hai. Prefix 1 ko 2 passes chahiye, time 9. Prefix 3 ko 1 pass chahiye, time 7. Baaki 2 prefixes fit nahi hote. Printed time 7 hai.

**Time complexity:** O(m + q). Prefix arrays banana string par 1 pass hai, har sawaal O(1) hai, aur dock check prefixes par 1 aur pass hai. Sabse bade test ke liye ye lagbhag 1.2 · 10^5 simple steps hain. Seedha simulation har sawaal par O(k) hai, 10^18 tak.

**Space complexity:** 2 prefix arrays ke liye O(m), aur output.

Dilchasp observations:

- **Repeat hone wala process ek pass aur ek remainder hai.** Jab bhi rules period `m` ke saath repeat hon, time ko `j · m + i` likho. "Bahut der tak simulate karo" wali zyadatar problems isi split se shuru hoti hain.
- **Prefix array exclusive hona chahiye.** `m + 1` entries aur aage ek 0 ke saath, "`r` letters ke baad" har `r` ke liye `px[r]` hai, 0 aur `m` bhi.
- **Har division ko 3 sawaal chahiye:** kya divisor 0 hai, kya division exact hai, aur kya result range me hai? Dock check bas yahi 3 sawaal hain, dhyaan se poochhe hue.
- **Ek aasaan case ko apni branch chahiye ho sakti hai.** `(0, 0)` ka shift robot ko ek band loop me chalata hai, aur shift se koi division mumkin nahi.

Humne ise kaise test kiya:

- Brute force ne position sawaalon ke liye har letter gina aur dock ke liye robot ko step by step chalaya, brute force section wale bound ke andar. Usne har chhota test check kiya.
- Shift `(0, 0)` wali strings, sirf `R` aur `L` wali, aur sirf `U` aur `D` wali strings helper ki har branch test karti hain, `dx = 0` aur `dy` 0 nahi wala case bhi.
- Drift ke "peeche" wale docks, kai passes ke baad hi pahunchne wale docks, aur 2 alag prefixes se pahunchne wale docks sign check, "sirf pehla pass" wali galti aur minimum ko test karte hain.
- `k = 0`, `m` ka multiple `k`, aur `m = 1` ke saath `k = 10^18` remainder aur 64-bit types test karte hain.
- Lagbhag 10^12 door ke docks jawab wale time ko lagbhag 10^17 banate hain.
- `m = 10^5` aur `q = 2 · 10^4` wale bade tests speed check karte hain.

Aam galtiyan:

- `k` steps ek-ek karke chalna.
- C++ me `int loops = k / m;`.
- Inclusive prefix ko exclusive ki tarah padhna, ya galat array ke saath `pre[r + 1]`.
- `dx` 0 hone par usse divide karna.
- `j < 0` maan lena, ya remainder wala division.
- Dock tak pahunchne wale pehle prefix par ruk jaana.
- JavaScript me `BigInt` ki jagah `Number`.

Is chapter ki related problems: `state-cycle-shortcut` (ek process jo tail ke baad hi repeat hota hai, to jump ke liye cycle ki shuruaat chahiye) aur `paint-robot-cells` (ek robot walk jahan visit kiye cells matter karte hain, step by step simulate kiya hua).

Interview follow-ups:

- **Agar bahut saare docks hon to?** Har ek ke liye dock loop chalao. `d` docks ke saath ye O(d · m) hai. Isse behtar ke liye, prefixes ko us line ke hisaab se group karo jis par wo hain. 2 cells shift ki same line par hain jab `x · dy - y · dx` same ho. Tab har dock ko 1 lookup aur 1 binary search chahiye.
- **Agar grid `W × H` size ka torus ho, wrap hone wale edges ke saath?** Position wahi formula hai, mod `W` aur mod `H` lekar. Multiply karne se pehle `loops mod W` compute karo, taaki products chhote rahein.
- **Pehle `k` steps me robot kitne alag cells par jaata hai?** Agar shift `(0, 0)` hai, to ye alag prefix cells ki ginti hai. Warna, same line wale prefixes kuch passes ke baad overlap karte hain, aur ginti ke liye upar wala grouping idea chahiye.

**Revision card:** `k` steps ke baad cell = `(k / m) · (dx, dy) + (px[k mod m], py[k mod m])`, `m + 1` cells ke exclusive prefix ke saath; passes `k / m` 64-bit hain, kabhi `int` nahi; dock `t = j · m + i` par pahunchta hai jab `j · (dx, dy)` prefix `i` se gap ke barabar ho, shift `(0, 0)` pehle sambhalo, exact division aur `j ≥ 0`; saare prefixes par sabse chhota time lo, warna -1; O(m + q).

**Time ko poore passes aur extra letters me todo, aur 10^18 steps chalne wala robot string ka 1 pass aur ek multiplication ban jaata hai.**
