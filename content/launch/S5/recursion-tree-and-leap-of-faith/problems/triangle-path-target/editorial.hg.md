## Samasya

**Ek triangle me digits ki `r` rows hain. Raasta upar se shuru hota hai aur har row par lower-left ya lower-right padosi par utarta hai, neeche tak. Un raaston ko gino jinke numbers ka jod theek `S` hai. Ise ek recursive function `ways(row, col, need)` se likho.**

```text
Input          Output
2              2
3 9            1
3
1 4
5 2 0
2 7
4
3 9
```

Pehle triangle ke 4 raaston ke jod `3 + 1 + 5 = 9`, `3 + 1 + 2 = 6`, `3 + 4 + 2 = 9` aur `3 + 4 + 0 = 7` hain. Un me se do 9 banate hain. Doosre ke raaste `4 + 3 = 7` aur `4 + 9 = 13` hain, to ek raasta 7 banata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ginti wali samasya me pehla sawaal hai "theek-theek ek jawab kise maana jaaye?", aur doosra "kitne ummeedwaar hain?"

Chalo statement ko uske **key hisson** me todte hain:

- Raasta **upar ke cell se shuru** hota hai aur **neeche wali row par khatam** hota hai. Ye har row me theek ek cell chhoota hai.
- Ek row ke cell `col` se raasta agli row ke cell **`col`** ya cell **`col + 1`** par jaata hai. Baayen se 0 se numbered cells me ye lower-left aur lower-right padosi hain.
- Hum un raaston ko ginte hain jinka jod **theek** `S` hai, kam se kam `S` nahi.
- Do raaste **alag** hain agar wo kahin alag cell use karte hain, chahe unke jod barabar hon.
- **Neeche ka number bhi ginta** hai.
- `ways` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long ways(int row, int col, int need) {
    // take the number at (row, col)
    // base case: the bottom row, the path ends here
    // recursive case: count the paths through the two cells below
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek cell aur abhi jodne ki baaki raqam leta hai, raaston ki ginti lautata hai, aur neeche ke cells par khud ko bulata hai.

### Input ke baare me sawaal

- Kya `r` 1 ho sakta hai? **Haan.** Tab ek raasta hai, sirf upar ka number.
- Kya koi number 0 ho sakta hai? **Haan.** Zeros kai raaston ka jod ek jaisa bana dete hain.
- Kya `S` 0 ho sakta hai? **Haan.** Tab sirf zeros wale raaste ginte hain.
- Kya `S` har raaste se bada ho sakta hai? **Haan**, 200 tak, jabki ek raasta zyada se zyada `9 · 18 = 162` hai. Tab jawab 0 hai.
- Kitni rows? **18 tak.**
- Kitne triangles? **5 tak.**

### Jawab ke baare me sawaal

- Kitne raaste hain? **`2^(r−1)`**: neeche ke `r − 1` kadamon me se har ek par ek chunaav, baayen ya daayen. `r = 18` ke liye ye `131072` hai.
- Kya jawab 0 ho sakta hai? **Haan.** Kya ye saare raaste ho sakte hain? **Haan**, jab har raaste ka jod ek jaisa ho, jaise zeros ka triangle aur `S = 0`.
- Kya jawab `int` me aata hai? **Haan**, zyada se zyada `131072`. Phir bhi aadat se ginti ke liye `long long` lete hain; iska koi kharch nahi.

> **Note:** "Kitne ummeedwaar hain?" tareeka tay karta hai. Yahan jawab, `2^17`, itna chhota hai ki **har** raasta aazmaya ja sake. 60 rows ke saath aisa nahi hota, aur tumhe naya idea chahiye hota. Tareeka chunne se pehle ye ginti hamesha karo.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
r = 1, S = 5, triangle: 5   ->  1
```

**Kyun ye example?** Ye sabse chhota triangle hai. Upar ka cell hi neeche ka cell hai, to raasta turant khatam hota hai, aur uska number ginna zaroori hai. Ye apne sabse shuddh roop me hamara base case hai.

```text
r = 3, S = 9, triangle: 3 / 1 4 / 5 2 0   ->  2
```

**Kyun ye example?** Isme 4 raaste hain, do jo target par lagte hain aur do jo chook jaate hain, ek neeche aur ek upar. Ye pehla sample hai, aur ise hum haath se chalaayenge.

```text
r = 4, S = 0, triangle of zeros   ->  8
```

**Kyun ye example?** Har raaste ka jod ek jaisa hai, to `2^3 = 8` raaston me se har ek ginta hai. Ye dikhata hai ki jawab raaston ki ginti jitna bada ho sakta hai, aur ek jaise numbers wale do raaste phir bhi do raaste hain.

Kuch observations:

- Raasta upar ka number `a` lene ke baad bhi `S − a` chahta hai. Aur baaki raasta ek **chhote triangle** ka raasta hai: jo lower-left cell se shuru hota hai, ya jo lower-right cell se shuru hota hai.
- Ye do chhote triangles **overlap** karte hain: pehle sample me neeche wali row ke beech ka cell `2` dono ka hissa hai. Par raasta apne pehle kadam par ek taraf chunta hai, to koi raasta dono taraf nahi gina jaata.
- Ek cell se raaston ki ginti sirf do cheezon par nirbhar hai: **cell** aur **abhi kitna chahiye**.

### Brute force

Sabse seedha idea hai har raaste ki list banana. Ek raasta uske `r − 1` chunaavon se tay hota hai, baayen ya daayen. To chunaavon ko `0` se `2^(r−1) − 1` tak ke ek number ki bits ki tarah likho: bit `k` batati hai ki kadam `k + 1` daayen jaata hai ya nahi.

```python
count = 0
for mask in range(1 << (r - 1)):
    col = 0
    total = tri[0][0]
    for row in range(1, r):
        if mask >> (row - 1) & 1:
            col += 1
        total += tri[row][col]
    if total == s:
        count += 1
```

Ye sahi hai: har mask ek raasta hai, aur har raasta ek mask. Iska time `2^(r−1)` raaste guna har ek ke `r` kadam hai. 18 rows ke paanch triangles ke liye ye lagbhag `5 · 131072 · 17 ≈ 1.1 · 10^7` steps hai. Humne naapa: Python me lagbhag 1.5 seconds. Ye pass hota hai, par har ek raaste ke liye triangle ka upar wala hissa phir se chalta hai.

### Optimal

Chalo **leap of faith** lagaate hain. Maan lo `ways(row + 1, c, x)` pehle se batata hai ki cell `(row + 1, c)` se neeche tak kitne raaston ka jod `x` hai. Hum un raaston ka peechha nahi karte. Hum sirf poochhte hain ki jodna kaise hai.

Cell `(row, col)` par khade ho, abhi `need` jodna baaki hai. Uska number `a = tri[row][col]` lo. Ab `need − a` bacha.

- **Base case:** `row` neeche wali row hai. Raasta yahin khatam hota hai. Agar `need − a == 0` to ye **ek** raasta ginta hai, warna zero raaste.
- **Recursive case:** raasta lower-left cell ya lower-right cell se aage jaata hai, aur raaston ke ye do group overlap nahi karte. To

```text
ways(row, col, need) = ways(row + 1, col,     need − a)
                     + ways(row + 1, col + 1, need − a)
```

Triangle ka jawab `ways(0, 0, S)` hai.

Chalo ise pehle sample par haath se chalaate hain, upar ke cell se, aur recursion tree banaate hain. Har line ek call hai; arrow dikhata hai ki neeche wali call kya lautati hai:

```text
ways(0,0,9)  cell 3, 6 left
├── ways(1,0,6)  cell 1, 5 left
│   ├── ways(2,0,5)  cell 5, 0 left  -> 1
│   └── ways(2,1,5)  cell 2, 3 left  -> 0
└── ways(1,1,6)  cell 4, 2 left
    ├── ways(2,1,2)  cell 2, 0 left  -> 1
    └── ways(2,2,2)  cell 0, 2 left  -> 0
```

Upar wapas aate waqt: `ways(1,0,6)` `1 + 0 = 1` lautata hai, `ways(1,1,6)` `1 + 0 = 1` lautata hai, aur `ways(0,0,9)` `1 + 1 = 2` lautata hai. Ye jawab se milta hai.

Ab baayen aadhe ke liye stack frames ki list us kram me banaate hain jisme wo zinda rehte hain:

```text
ways(0,0,9)  takes 3, needs 6 more, calls ways(1,0,6)
  ways(1,0,6)  takes 1, needs 5 more, calls ways(2,0,5)
    ways(2,0,5)  bottom: 5 - 5 = 0, returns 1
  ways(1,0,6)  left gave 1, calls ways(2,1,5)
    ways(2,1,5)  bottom: 5 - 2 = 3, returns 0
  ways(1,0,6)  returns 1 + 0 = 1
ways(0,0,9)  left gave 1, calls ways(1,1,6)
```

Kisi bhi pal 3 se zyada frames zinda nahi hain: har row ka ek. To **depth** `r` hai, zyada se zyada 18. Yahan stack kabhi mushkil nahi. Jo badhta hai wo hai **calls ki ginti**.

#### Calls ginna

Recursion tree hume kharch batata hai. Har call jo neeche wali row par nahi hai, theek do calls karti hai. To:

- tree ke level 0 par 1 call hai (upar ka cell),
- level 1 par 2 calls,
- level `k` par `2^k` calls,
- level `r − 1`, yaani neeche wali row, par `2^(r−1)` calls. Ye **leaves** hain, har raaste ki ek.

Total `1 + 2 + 4 + ... + 2^(r−1) = 2^r − 1` hai. Pehle sample ke liye ye `2^3 − 1 = 7` calls hain, drawing ki saat lines. `r = 18` ke liye ye `262143` calls hain, aur aise paanch triangles ke liye `1310715` calls.

**Time = (calls ki ginti) × (har call ka kaam).** Har call ek ghatav, ek tulna aur zyada se zyada ek jod karti hai, to `O(1)`. Time complexity har triangle ke liye `O(2^r)` hai. Humne apna Python reference 18 rows ke paanch triangles par naapa: hamari machine par lagbhag 0.15 seconds, 3 seconds ki limit ke kahin andar.

#### Doosra haath ka run: zeros ka triangle

Chalo doosre sample ke pehle triangle par ginti jaanchte hain, zeros ki 4 rows aur `S = 0`. Har cell me `a = 0` hai, to `need` neeche tak 0 hi rehta hai, aur har neeche wali call 1 lautati hai. Chalo har cell ke liye wo number likhte hain jo uski call lautati hai, row-dar-row neeche se:

```text
row 3:   1   1   1   1      bottom calls: 0 - 0 = 0, so each returns 1
row 2:     2   2   2        each adds its two lower neighbours: 1 + 1
row 1:       4   4          2 + 2
row 0:         8            4 + 4
```

Upar 8 lautata hai, raaston ki ginti. Par dhyaan do: ye table dikhati hai ki **har cell** kya lautata hai, ye nahi ki kitni calls hain. Row 2 aur row 3 ke beech ke cells upar ke do cells se pahunche jaate hain, to unhe ek se zyada baar bulaaya jaata hai. Recursion tree me ab bhi `2^4 − 1 = 15` calls hain: 1 + 2 + 4 + 8. Table me sirf 10 cells hain. Fark, 5 calls, dohraaya gaya kaam hai. Is chhote triangle me ye kuch nahi; bade triangle me zyaadatar calls dohraav hain.

#### Do ginti seedhe kyun judti hain

Kya baayen aur daayen ki ginti jodna surakshit hai? Do baatein sach honi chahiye. **Koi raasta do baar nahi gina jaata:** har raasta theek ek pehla kadam leta hai, baayen ya daayen, to wo do group me se theek ek ka hai. **Koi raasta chhoot-ta nahi:** jo bhi raasta `(row, col)` se shuru hota hai aur abhi neeche nahi pahuncha, use koi pehla kadam lena hi hai, to wo kisi ek group me hai. Dono guno wala bantwaara ek partition hai, aur partition ka size uske hisson ke size ka jod hai. Ye chhota sa tark har us "pehle chunaav se gino" recursion ke peeche hai jo tum likhoge.

Dekho ki ye brute force se **kam** kaam hai, jabki dono har raasta aazmaate hain. Brute force `2^(r−1)` raaston me se har ek ke liye saare `r` cells par chalta hai. Recursion raaston ki har **saajhi shuruaat** par sirf ek baar chalta hai: upar ka cell ek baar chhua jaata hai, `131072` baar nahi.

#### Galat raaste

Teen galtiyaan dekhne layak hain; har ek kuch tests pass karti hai.

**Galat raasta 1: "theek" ki jagah "kam se kam".** Neeche `return 1 if left_over <= 0 else 0` likhna aasan hai, ye sochkar ki "raaste ne kaafi jod liya". Pehle sample ke doosre triangle par raasta `4 + 9 = 13` `7 − 13 = −6` chhodta hai, aur gina jaata hai. Jawab 1 ki jagah 2 ho jaata hai. **Seekh: statement ki tulna shabd-dar-shabd padho. "Theek `S`" matlab `== 0`, aur kuch nahi.**

**Galat raasta 2: galat padosi.** Beech me bani drawing me kisi number ka lower-left padosi "ek baayen" lagta hai. To koi `ways(row + 1, col − 1, ...)` aur `ways(row + 1, col, ...)` likhta hai. Column `−1` crash karta hai, to wo ek check `if col < 0: return 0` jod deta hai. Ab ye chalta hai, par galat cells par chalta hai: column 0 se ye sirf column 0 par ja sakta hai, to ye sirf baayen kinaare ka peechha karta hai. Pehle sample par ye `3 + 1 + 5` ginta hai aur kuch nahi: 2 ki jagah 1. **Seekh: jab triangle ko arrays me baayen se lagakar rakhte ho, to `(row, col)` ke neeche ke cells `(row + 1, col)` aur `(row + 1, col + 1)` hain. Kisi tasveer par bharosa karne se pehle chhoti drawing par indices jaancho.**

**Galat raasta 3: ek row pehle jaanchna.** Base case likhne ka ek aur tareeka hai: "neeche wali row par 1 lautao agar `need == 0`". Par neeche wali row par `need` wo hai jo neeche ka number lene se **pehle** chahiye. Jaanch ek row pehle chalti hai, to aakhri row ki value kabhi nahi judti. Pehle sample par jod `3 + 1 = 4`, `4`, `7` aur `7` ban jaate hain, aur koi 9 nahi: ye 0 print karta hai. Jis triangle ki neeche wali row saari zeros ho, us par ye sanyog se chal jaata hai, isliye ye jaldi ke test me bach sakta hai. **Seekh: tay karo ki `need` ka matlab kya hai ("abhi chahiye, is cell ko milakar") aur har line me, base case me bhi, wahi matlab rakho.**

Chalo dohraate hain:

1. Ek cell se raasta wo cell plus neeche ke do cells me se ek se raasta hai.
2. `ways(row, col, need) = ways(row + 1, col, need − a) + ways(row + 1, col + 1, need − a)`, neeche wali row base case: `1` agar `need == a`.
3. Recursion tree me `2^(r−1)` leaves aur `2^r − 1` calls hain, to time `O(2^r)` hai, `r ≤ 18` ke liye theek.
4. Depth sirf `r` hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya neeche wali call jaanchne se pehle apna number ghatati hai? Haan: `left_over = need − tri[row][col]` pehle aata hai.
- Kya ye **theek** zero jaanchti hai? Haan, `left_over == 0`.
- Kya padosi `col` aur `col + 1` hain? Haan.
- Kya upar wali call `(0, 0)` se `need = S` ke saath shuru hoti hai? Haan.
- Kya ek row wala triangle sambhala gaya? Haan: upar ka cell neeche wali row par hai, to base case turant jawab deta hai.
- Kya har naye test ke liye triangle reset hota hai? Haan, har triangle ke liye wo phir se padha jaata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain. Har neeche wali call dekhti hai ki kya bacha; baaki har call apne do neeche ke padosiyon ki ginti jodti hai.

[[visual:triangle-dry-run]]

### Time complexity kya hai?

Recursion tree me `2^r − 1` calls hain aur har ek `O(1)` kaam karti hai, to Time complexity har triangle ke liye `O(2^r)` hai. 18 rows ke zyada se zyada 5 triangles ke saath ye kul milakar zyada se zyada `1310715` calls hain. Bitmasks wala brute force `O(2^(r−1) · r)` hai, `r = 18` ke liye lagbhag 8 guna zyada steps.

### Space complexity kya hai?

Triangle `O(r^2)` numbers leta hai. Stack har row ka ek frame rakhta hai, to `O(r)`, zyada se zyada 18 frames.

### Dilchasp observations

- Is samasya ka recursion tree ek **full binary tree** hai: `2^(r−1)` leaves, har raaste ki ek, aur `2^r − 1` nodes. Uske nodes ginne se hume seedha running time mil gaya.
- Depth bahut chhoti hai aur chaudai bahut badi. Ye lambi chain ka ulta hai, jahan depth khatra hai.
- Kai calls **ek hi sawaal** poochhti hain. Cell `(2, 1)` upar ke dono cells se pahuncha jaata hai; bade triangle me ek hi cell ke baare me ek hi `need` ke saath kai baar poochha jaata hai. Un jawabon ko yaad rakhna kaam ko exponential ki jagah polynomial bana dega. Us idea ka ek naam hai jo tum jaldi seekhoge; `r ≤ 18` ke liye hume uski zaroorat nahi.
- Ginti ko "pehla kadam baayen ya daayen" se baantna hi asli chaal hai. Do group koi raasta share nahi karte, to unki ginti seedhe judti hai.

### Aam galtiyan

- `sum == S` ki jagah `sum ≥ S` ginna.
- Baayen se lagaye array me padosi `col − 1` aur `col`.
- Neeche wali row par neeche ka number lene se pehle `need == 0` jaanchna.
- Bhool jaana ki `r = 1` ek raaste wala poora triangle hai.
- Rows galat padhna: row `i` me `i` numbers hain, `r` nahi.

### Edge cases jo hamare tests jaanchte hain

Ek row wale triangles, aise triangles jahan sirf baayan kinara ya sirf daayan kinara target par lagta hai, aise triangles jahan sirf neeche wali row tay karti hai, aise triangles jahan har raaste ka jod ek jaisa hai (sab ginte hain ya koi nahi), aise targets jahan koi raasta nahi pahunchta, zeros ke saath `S = 0`, nines ki 18 rows ke saath `S = 162` aur `S = 161`, aur sabse bada jawab, `131072`.

### Interview follow-ups

- "Target par lagne wala ek raasta print karo." Jab koi call non-zero ginti lautaye, to us taraf jao jisne non-zero lautaya aur cell note karo.
- "Agar `r` 60 hota to?" Tab `2^59` raaste bahut zyada hain. Dhyaan do ki `ways` sirf `(row, col, need)` par nirbhar hai: zyada se zyada `60 · 60 · 541` alag sawaal. Har jawab ek baar rakhna ilaaj hai, aur tum use apne alag topic ki tarah miloge.
- "Iski jagah sabse bada raasta jod dhoondho." Gintiyon ke `+` ko jodon ke `max` se badlo: wahi recursion tree, alag combine.

**Reflection se nayi seekh purane idea se judti hai: leap of faith ne recursion do lines me likh diya; uska recursion tree banane se, `2^(r−1)` leaves aur `2^r − 1` calls, chalane se pehle hi pata chal gaya ki ye kaafi tez hoga.**
