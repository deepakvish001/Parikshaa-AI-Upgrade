## Samasya

**`t` messages diye hain, har ek ke saath rows ki ginti `k`; har message ko `k` rows par saanp ki tarah likho (row 1 se row `k` tak neeche, waapas row 1 tak upar, phir neeche, har column me 1 character), phir rows ko upar se neeche, har ek left se right padho, aur jo padha wo print karo.**

```
Input:
1
3 MELAGATE

Output:
MGEAAELT
```

3 rows par `MELAGATE` ke characters rows 1, 2, 3, 2, 1, 2, 3, 2 par girte hain:

```
M . . . G . . .
. E . A . A . E
. . L . . . T .
```

Row 1 `MG` padhti hai, row 2 `EAAE`, row 3 `LT`. Saath me: `MGEAAELT`.

## Samasya samjho

Output message ka ek **naya kram** hai: har character theek ek baar aata hai, sirf order badalta hai. To poora kaam ye tay karna hai ki har character kis row par girta hai, aur phir rows ko order me likhna hai.

Code me rows ko 0 se `k - 1` tak number karte hain (statement doron ko 1 se ginta hai; is khiskaav se kuch nahi badalta). Ye raha `k = 4` aur 13 characters ke message ke liye har position ki row:

| position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| row | 0 | 1 | 2 | 3 | 2 | 1 | 0 | 1 | 2 | 3 | 2 | 1 | 0 |

Rows neeche 0, 1, 2, 3 jaati hain, phir upar 2, 1, phir 0 se dobara neeche. Pattern har **6** positions par dohrata hai, jo `2k - 2` hai: neeche ki row tak `k` steps, phir beech ki rows se `k - 2` steps upar, aur agla step phir upar wali row hai. Upar wali row aur neeche wali row har cycle me **ek baar** aati hain; har beech wali row **do baar**, ek baar neeche jaate hue aur ek baar waapas upar aate hue.

**2 edge cases.** Cycle `2k - 2` me 2 jaal chhupe hain:

- **`k = 1`:** cycle `0` hai. Mudna hai hi nahi; har character akeli row par hai, aur jawab khud message hai. Jo bhi code cycle se divide karta hai ya usse step karta hai wo yahan toot-ta hai: 0 ka step hamesha ghoomta rehta hai, ya error deta hai.
- **`k ≥ n`:** saanp har character par 1 row neeche jaata hai aur message neeche pahunchne se pehle (ya theek wahan) khatam ho jaata hai. Kisi row ko 1 se zyada character nahi milta, rows usi order me padhi jaati hain jisme bhari gayin, aur jawab phir khud message hai.

> **Note:** Har "ise ek pattern me likho, doosre tareeke se padho" task ke liye achhi aadat: pehle pattern ka **period** dhoondho, phir poochho ki period 0 ho ya input se bada ho to kya hota hai. Ye 2 sawaal code likhne se pehle hi zyadatar bugs dhoondh lete hain.

Hal ka dhaancha, hal jaane se pehle:

```
read t -> for each (k, s): if k == 1 or k >= n print s; else put each character in its row -> join the rows -> print
```

### Input ke sawaal

- Messages kaise diye hain? **Har line me 1, `k`, ek space, aur message ki tarah.** Message me spaces nahi (har character ka code 33 se 126 tak), to har line se 2 tokens padhna safe hai.
- `k` kitna bada? **1 se `10^6` tak,** aur ye message se bahut bada ho sakta hai.
- Message kitna lamba? **Kam se kam 1 character,** aur saare messages milkar zyada se zyada `8 · 10^5` characters.
- Kya message me digits aur nishaan ho sakte hain? **Haan,** jaise `PATNA-JN-12`. Wo bhi baaki characters jaise hi hain.

### Output ke sawaal

- Kitni lines? **`t`, har message ka 1 code.**
- Har code kitna lamba? **Theek apne message jitna,** kyunki har character ek baar print hota hai.
- Kya code bina badle message ho sakta hai? **Haan:** jab `k = 1`, jab `k ≥ n`, aur kabhi kabhi sanyog se, jaise jab saare characters same hon.
- Code me pehla character kaun sa aata hai? **Hamesha message ka pehla character,** kyunki position 0 upar wali row par hai aur upar wali row pehle padhi jaati hai. Ye kisi bhi output par jaldi ka check deta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch messages haath se hal karte hain.

**Example 1:** Sample 1, `k = 3`, `MELAGATE` → `MGEAAELT`.

**Kyun ye example?** Isme 2 poore mod hain: neeche (`L` ke baad) aur upar (`G` ke baad). Row 1 (beech wali row) ko 4 characters milte hain, bahar wali rows se dugne, jo dikhata hai ki beech ki rows har cycle me do baar aati hain.

**Example 2:** Sample 2, `HOLI` `k = 1` ke saath, `RANG` `k = 5` ke saath, `RANG` `k = 4` ke saath → har code khud message hai.

**Kyun ye example?** Ye 2 edge cases hain. `k = 1` ke saath mudne ko kuch nahi; `k ≥ n` ke saath saanp kabhi nahi mudta. 4 characters ke liye `k = 4` theek seema hai: aakhri character neeche wali row par girta hai, aur uske baad ka mod kabhi nahi hota.

**Example 3:** Sample 3, `k = 4`, `PATNA-JN-12` → `PJA-NTA-2N1`, aur `k = 2`, `abcdef` → `acebdf`.

**Kyun ye example?** 4 rows par 2 beech wali rows hain, aur message cycle ke beech me, upar jaate hue khatam hota hai. `k = 2` ke saath koi beech wali row nahi: cycle `2` hai, aur saanp bas 2 rows ke beech baari baari chalta hai, to code even positions ke baad odd positions hai.

**Example 4:** `k = 3`, `ABCDEFGHI` → `AEIBDFHCG`.

**Kyun ye example?** 3 rows par 9 characters theek 4 ke 2 poore cycles aur 1 hain, to message upar wali row par khatam hota hai. Rows: row 0 par A, E, I; row 1 par B, D, F, H; row 2 par C, G.

Chalo Example 1 ki position 0 se shuru karke characters haath se latkaate hain. Hum abhi ki row `r` aur direction `step` rakhte hain (neeche jaate hue +1, upar jaate hue -1):

- `M` → row 0. Row 0 upar hai, to direction neeche; `r` 1 banta hai.
- `E` → row 1. Kinara nahi; `r` 2 banta hai.
- `L` → row 2. Row 2 neeche hai (`k - 1`), to direction upar mudti hai; `r` 1 banta hai.
- `A` → row 1; `r` 0 banta hai.
- `G` → row 0. Upar: direction neeche mudti hai; `r` 1 banta hai.
- `A` → row 1; `r` 2 banta hai.
- `T` → row 2. Neeche: upar mudo; `r` 1 banta hai.
- `E` → row 1.

Rows: `M G`, `E A A E`, `L T`. Upar se padho: `MGEAAELT`.

Observations:

- **Mod kinare wali row par hota hai, wahan character rakhne ke baad.** Neeche wali row ko har visit par 1 character milta hai, 2 nahi. 1 step der se mudna kinare par lagatar 2 characters rakh deta hai.
- **Rows chalte chalte bhari ja sakti hain.** Har character apni row ke ant me jaata hai, to har row pehle se left-to-right order me hai. Rows ko upar se neeche jodna hi jawab hai.
- **Sirf `min(k, n)` rows me kabhi character ho sakta hai.** Agar `k` `10^6` hai aur message me 5 characters, to row 5 aur neeche ki rows khaali rehti hain. Har message ke liye `10^6` khaali rows banana time barbaad karega, isliye edge case `k ≥ n` koi row banne se pehle sambhala jaata hai.
- **Pattern period `2k - 2` ke saath periodic hai,** to position ki row bina chale arithmetic se bhi nikal sakti hai.

**Pehle ek galat mod.** "Row `r` positions `r`, `r + cycle`, `r + 2 · cycle`, ... rakhti hai", to koi har row ko cycle se koodte hue padhta hai. Example 1 par, `cycle = 4`: row 0 ko positions 0, 4 → `M`, `G` milti hain; row 1 ko 1, 5 → `E`, `A`; row 2 ko 2, 6 → `L`, `T`. Code `MGEALT` hai, sirf 6 characters. **Par ye galat jawab deta hai!** Positions 3 aur 7 (`A` aur `E`) gayab hain: wo row 1 ke **upar** jaate hue wale visits hain. **Seekh: zigzag me bahar ki rows har cycle me ek baar aati hain aur beech ki rows do baar. Jo formula cycle se koodta hai use har beech wali row ke liye waapas chadhne wali position `j + cycle - 2r` jodni hogi.**

**Doosra galat mod.** Koi walk simulate karta hai par row range se bahar nikalne ke baad mudta hai: pehle chalo, aur agar `r` `k` ban gaya, to use waapas `k - 1` karo aur upar jao. Example 1 par rows 0, 1, 2, 2, 1, 0, 0, 1 ban jaati hain: saanp neeche wali row par 2 characters ke liye rukta hai aur upar wali par bhi 2. Row 0 ko `M`, `A`, `T` milte hain, row 1 ko `E`, `G`, `E`, row 2 ko `L`, `A`, aur code `MATEGELA` hai. **Par ye galat jawab deta hai!** Statement kehta hai ki row `k` ke baad saanp `k - 1` par jaata hai, kabhi dobara `k` par nahi. **Seekh: mod tab tay karo jab tum kinare wali row par khade ho, chalne se pehle. "Rakho, kinare par ho to mudo, phir chalo" kabhi ek kinare par lagatar do baar nahi jaata.**

### Brute force

Sabse seedha tareeka likhne ke order ki jagah padhne ke order ke saath chalta hai: upar se neeche har row ke liye, poore message par chalo aur us row par girne wale characters rakho.

```
h = min(k, n); cycle = 2h - 2 (or 1 if h == 1)
for r = 0 .. h - 1:
    for i = 0 .. n - 1:
        p = i % cycle
        row = p if p < h else cycle - p
        if row == r: append s[i]
```

Ye saaf taur par sahi hai: `p` cycle ke andar ki position hai, cycle ki pehli `h` positions rows `0..h - 1` neeche jaati hain, aur baaki waapas upar aati hain, to `cycle - p` upar jaate hue ki row hai. Aur har row left se right scan hoti hai, to uske characters order me nikalte hain.

Ye kitna slow hai? Ye har row par message par ek baar chalta hai: `min(k, n) · n` steps. `4 · 10^5` rows par `8 · 10^5` characters ke message ke liye ye `3.2 · 10^11` steps hain, 1 second se bahut aage; hamara C++ version 30 seconds se zyada chalta hai. `k` rows aur `n` columns ka poora grid banana bhi utna hi bura hai, aur use `k · n` cells ki memory bhi chahiye. Chhote messages ke liye dono achhe checkers hain.

Barbaadi kahan hai? Har character har row se check hota hai, par wo theek 1 row ka hai, aur hum chalte hue wo row nikaal sakte hain. To message par 1 walk, har character ko seedha uski row me daalte hue, kaafi hai.

### Optimal

**Step 0: edge cases.** Agar `k = 1` ya `k ≥ n`, jawab `s` hai. Use print karo aur agle message par jao. Yahan se aage, `2 ≤ k < n`.

**Step 1: row buffers.** `k` khaali buffers banao, har row ka 1 (ab `k < n` hai, to ye zyada se zyada `n` buffers hain).

**Step 2: walk.** Row `r = 0` aur `step = +1` se shuru karo. `s` ke har character ke liye:

- use buffer `r` me jodo;
- agar `r == 0`, `step = +1` karo; agar `r == k - 1`, `step = -1` karo;
- `r += step`.

**Step 3: padhna.** Buffers ko row 0 se row `k - 1` tak jodo. Wo string code hai.

Chalo Example 3, `k = 4`, `PATNA-JN-12` (11 characters), chalate hain. Positions ki rows 0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2 hain:

| row | positions | characters |
|---|---|---|
| 0 | 0, 6 | P, J |
| 1 | 1, 5, 7 | A, -, N |
| 2 | 2, 4, 8, 10 | T, A, -, 2 |
| 3 | 3, 9 | N, 1 |

Jode hue: `PJ` + `A-N` + `TA-2` + `N1` = `PJA-NTA-2N1`. Ye sample se match karta hai. Row 1 ko sirf 3 characters mile, 4 nahi, kyunki message position 10 par khatam ho gaya, saanp ke dusri baar row 1 tak chadhne se pehle.

**C++.**

```cpp
string snake(long long k, const string& s) {
    int n = (int)s.size();
    if (k == 1 || k >= n) return s;
    vector<string> rows(k);
    int r = 0, step = 1;
    for (char ch : s) {
        rows[r] += ch;
        if (r == 0) step = 1;
        else if (r == k - 1) step = -1;
        r += step;
    }
    string out;
    out.reserve(n);
    for (const string& row : rows) {
        out += row;
    }
    return out;
}
```

Jaldi wala `return s` `vector<string> rows(k)` se **pehle** aata hai, to `10^6` ka `k` kabhi `10^6` khaali strings nahi banata. `k` `long long` me sirf `n` se safe compare karne ke liye padha jaata hai; edge case ke baad wo `n` se kam hai, to `int` me aata hai. `out.reserve(n)` poore code ke liye ek saath jagah banata hai, kyunki uski lambai pata hai.

**Java.**

```java
static String snake(int k, String s) {
    int n = s.length();
    if (k == 1 || k >= n) return s;
    StringBuilder[] rows = new StringBuilder[k];
    for (int i = 0; i < k; i++) rows[i] = new StringBuilder();
    int r = 0, step = 1;
    for (int i = 0; i < n; i++) {
        rows[r].append(s.charAt(i));
        if (r == 0) step = 1;
        else if (r == k - 1) step = -1;
        r += step;
    }
    StringBuilder out = new StringBuilder(n);
    for (StringBuilder row : rows) {
        out.append(row);
    }
    return out.toString();
}
```

Java ka `String` immutable hai, to har row ek `StringBuilder` hai; loop me `String` me `+=` se jodna har baar row copy karta. `new StringBuilder[k]` `null`s ka array banata hai, to har builder use se pehle banana padta hai; chhota loop bhoolna pehle `append` par `NullPointerException` deta hai.

**Ye sahi kyun hai?** Walk position `i` ko wahi row deta hai jo statement batata hai: wo upar wali row se shuru hota hai, har character par 1 row chalta hai, aur theek tab mudta hai jab wo upar ya neeche wali row par khada ho, to wo kabhi range se bahar nahi jaata aur kabhi kinare wali row nahi dohrata. Har character message ke order me apni row me judta hai, to har buffer us row ke characters left se right rakhta hai. Buffers ko upar se jodna theek wo order deta hai jisme printer padhta hai.

**Formula wala tareeka.** Walk sahi karna aasaan hai, par periodic pattern ek seedha formula bhi deta hai, jo C aur JavaScript references use karte hain. `cycle = 2k - 2` ke saath, row `r` positions `j = r, r + cycle, r + 2 · cycle, ...` rakhti hai (neeche jaate hue visits), aur beech wali row (`0 < r < k - 1`) har ek ke theek baad `j + cycle - 2r` bhi (usi cycle me upar jaate hue visit), jab tak wo `n` se kam ho. Example 3 par, `cycle = 6` ke saath row 1: `j = 1` position 1 deta hai aur phir `1 + 6 - 2 = 5`; `j = 7` position 7 deta hai aur phir `11`, jo ant ke paar hai. To row 1 positions 1, 5, 7 padhti hai: `A`, `-`, `N`. Ye row buffers ke bina seedha code likhta hai, par isme phisalna aasaan hai: beech wali row ka term theek wahi hai jo pehla galat mod bhool gaya.

**Har row ko kitne characters milte hain?** Period ye bhi bina walk ke batata hai, jo neeche decoding wale follow-up me kaam aata hai. Maan lo `c = n / cycle` (poore cycles) aur `p = n % cycle` (bachi hui positions). Har poore cycle me upar aur neeche wali rows ko 1 character milta hai aur har beech wali row ko 2. Aakhri, adhoore cycle ki bachi positions `0..p - 1` rows `0, 1, ..., k - 1` ko jaati hain aur phir `k - 2, k - 3, ...` se waapas upar. To row `r` ko `c` (upar ya neeche) ya `2c` (beech) milte hain, plus 1 agar position `r` bachi hui positions me hai (`r < p`), plus 1 aur agar wo beech wali row hai aur uski waapas chadhne wali position `cycle - r` bhi unme hai (`cycle - r < p`). Example 3 par, `n = 11` aur `cycle = 6`: `c = 1`, `p = 5`. Row 0 ko 1 + 1 = 2 milte hain, row 1 ko 2 + 1 = 3 (uski waapas chadhne wali position 5, 5 se neeche nahi), row 2 ko 2 + 1 + 1 = 4 (uski waapas chadhne wali position 4, 5 se neeche hai), aur row 3 ko 1 + 1 = 2. Ye 2 + 3 + 4 + 2 = 11 hai, har character ek baar, aur table se match karta hai.

**Complexity boxes.** Brute force O(min(k, n) · n) hai. Kya hum characters ko (row, position) se sort kar sakte hain? Haan, wo O(n log n) me chalta hai, par zaroorat nahi: har character ki row chalte hue pata hai, aur walk pehle se positions ko left se right dekhta hai, to jodna order muft me deta hai. Walk O(n) hai, aur humein kam se kam message padhna hi hai, to ye sabse achha mumkin hai.

## Code likho

Agar mod saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `k = 1` kisi bhi cheez ke cycle ya direction use karne se pehle sambhala gaya hai?
- Kya `k ≥ n` koi row buffer banne se pehle sambhala gaya hai?
- Kya mod kinare wali row par, chalne se pehle, tay hota hai?
- Kya beech ki rows ko har cycle me apne dono visits milte hain?
- Kya har row ek badhta buffer hai (`string`, `StringBuilder`, list), har append par copy hone wala `String` nahi?
- Kya har code ki lambai uske message jitni hai?
- Kya saara output ikattha karke ek baar print hota hai?

**Padhne ke baare me.** Har line `k`, ek space, aur bina spaces ka message hai, to yahan token reading sahi hai: `cin >> k >> s`, `StringTokenizer`, `split()`. Message 1 token me `8 · 10^5` characters lamba ho sakta hai, jise `cin >> s` aur `StringTokenizer` bina dikkat sambhalte hain. C me `scanf("%800000s", s)` use utne size ke buffer me padhta hai; width `scanf` ko buffer ke paar likhne se rokti hai.

**Output ke baare me.** Codes milkar messages jitne lambe hain, `10^4` lines tak me `8 · 10^5` characters tak. C++ unhe 1 `string` me ikattha karta hai, Java 1 `StringBuilder` me, Python aur JavaScript ek list me jo ek baar judti hai.

**Brute force ke saath test karo.** Grid wale brute force par bharosa karna aasaan hai: characters ko `min(k, n)` by `n` grid me banao aur row by row padho. Chhote `k` (2 se 5) aur order me `a, b, c, ...` se bane chhote messages wale random tests har galti ek nazar me dikha dete hain: gayab beech-row character, kinare par double visit, ya galat row order. `k = 1`, `k = n`, `k = n + 1` aur `k = 10^6` wale tests bhi jodo.

[[code-tabs]]

C++, Java aur Python versions row buffers ke saath walk use karte hain. C aur JavaScript versions cycle `2k - 2` wala formula use karte hain, code seedha likhte hue: har row `r` ke liye `j = r, r + cycle, ...` se koodo aur, beech ki rows ke liye, `j + cycle - 2r` jodo jab wo message ke andar ho. Dono tareeke har test par same output dete hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki saanp ke neeche aur upar jaate hue har character apni row par girta hai, aur phir har row upar se padhi jaati hai.

[[visual:snake-banner-dry-run]]

Rows `M G`, `E A A E` aur `L T` ki tarah bharti hain, aur unhe upar se padhna `MGEAAELT` print karta hai.

**Time complexity:** har message par O(n): har character par 1 append aur 1 join, to saare messages ke liye O(kul lambai), zyada se zyada `8 · 10^5` steps. Row-by-row scan ko sabse bade test par `3.2 · 10^11` steps tak chahiye.

**Space complexity:** row buffers ke liye O(n), jo har character ek baar rakhte hain, aur sirf `min(k, n)` buffers bante hain.

Dilchasp observations:

- **Zigzag period `2k - 2` ke saath periodic hai.** `k` rows neeche, `k - 2` upar. Period jaanna zaroorat padne par walk ko arithmetic me badal deta hai.
- **Bahar ki rows ko har period me 1 visit milta hai, beech ki rows ko 2.** Ye ek baat formula aur uska sabse aam bug dono samjhati hai.
- **Edge cases period se aate hain.** `k = 1` period ko 0 banata hai, aur `k ≥ n` ka matlab pehla period kabhi poora nahi hota. Dono message bina badle lautate hain.
- **Likhne ke order me chalte hue padhne ki key se buckets banao.** Yahan key row hai; buckets me jodna har bucket ke andar order muft me rakhta hai. Yahi trick matrix ko diagonals se padhti hai ya records ko din se group karti hai.
- **Kabhi aisi had se allocate mat karo jo data ko chhota bana de.** 5-character message ke liye `k` `10^6` ho sakta hai; `min(k, n)` allocate karna kaam ko input se bandha rakhta hai.

Humne ise kaise test kiya:

- Grid wale brute force ne har chhota test check kiya.
- 2 se 5 rows par alphabet messages gayab waapas chadhne wala character aur kinare par double visit pakadte hain.
- Lambe messages ke saath `k = 1` 0 ka cycle pakadta hai: Python wrong solution 0 ke step par crash hota hai.
- `k = n`, `k = n + 1` aur `k = 10^6` check karte hain ki message bina badle waapas aaye.
- `k = 10^6` ke saath `10^4` chhote messages har message ke liye `k` row buffers banana pakadte hain: wo wrong solution limit se 30 guna se zyada chalta hai.
- `4 · 10^5` rows par `8 · 10^5` characters ka message row-by-row scan pakadta hai.
- Nishaan aur digits ke messages (`!#$%&`, `PATNA-JN-12`) check karte hain ki koi character khaas na maana jaaye.

Aam galtiyan:

- `k = 1` bhoolna, to cycle 0 hai ya direction kabhi tikti nahi.
- Sirf `r, r + cycle, ...` padhna aur beech ki rows ka doosra visit khona.
- 1 step der se mudna, to kinare ki rows ko lagatar 2 characters milte hain.
- `k` bahut bada ho tab `k` buffers banana.
- Java me rows `String +=` se banana, jo har baar row copy karta hai.
- Message ko line function se padhna aur uske aage ka `k` message ka hissa maan lena.

Is chapter ke jude problems: `longest-mirror-chant` (string par kai shuruaati jagahon, centres, se chalna), `pack-and-unpack-messages` (message ko naye kram me rakhne aur waapas laane ka ek aur tareeka) aur `front-letters-to-mirror` (purani string ke hisson se nayi string banana).

Interview follow-ups:

- **Decode kaise karoge: code aur `k` diye hain, message waapas lao?** Gino ki har row ko kitne characters milte hain (positions 0 se `n - 1` ki rows par chalo aur gino), code ko un lambaiyon ki rows me kaato, phir saanp dobara chalo aur har baar abhi ki row se agla character lo.
- **Agar rows ke liye extra memory use nahi karni?** Formula use karo: wo output ke alawa O(1) extra space ke saath `s` se seedha code likhta hai.
- **Bina walk ke position `i` ki row kya hai?** `p = i % (2k - 2)`, aur row `p` hai agar `p < k`, warna `2k - 2 - p`.
- **Agar saanp neeche se shuru ho aur pehle upar jaaye?** Rows ko ulto: row `r` `k - 1 - r` ban jaati hai, to buffers neeche se upar padho, ya `r = k - 1` aur `step = -1` se shuru karo.
- **Agar baari baari wali lines par rows right se left padhi jaayein?** Jodne se pehle har doosra buffer ulta karo. Likhne wala hissa nahi badalta.

**Revision card:** `k = 1` ya `k ≥ n` → `s`; warna `k` buffers, `r = 0`, `step = +1`; jodo, row 0 ya `k - 1` par mudo, chalo; upar se neeche jodo; formula: cycle `2k - 2`, row `r` `j` leti hai aur, beech ki rows ke liye, `j + cycle - 2r`; O(n).

**Pehle pattern ka period dhoondho; uske 2 chhor, 0 ka period aur input se lamba period, wahi hain jahan bugs rehte hain.**
