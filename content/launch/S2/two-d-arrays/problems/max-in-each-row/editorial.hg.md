## Samasya

**Hume scores ka ek grid milta hai jisme `n` rows (players) aur `m` columns (rounds) hain. Har row ke liye hume sabse accha score aur wo pehla column dhoondhna hai jahan wo aata hai. Phir poore grid ka sabse accha cell dhoondhna hai, tie par row-major kram me pehla. Hum do functions likhte hain: `firstMaxIndex(row)` aur `overallBest(g, cols)`.**

```text
Input                Output
4 4                  9 3
5 -2 9 9             -3 2
-7 -3 -3 -8          12 2
4 12 1 12            12 3
6 0 12 3             3 2
```

Player 1 ke paas rounds 3 aur 4 me `9` hai, isliye round `3` print hota hai. Player 2 ke saare scores negative hain, aur sabse accha `-3` hai. Score `12` teen baar aata hai, aur row-major kram me pehla player `3`, round `2` hai.

Ye samasya "max dhoondho" jaisi dikhti hai, jo hum kai baar kar chuke hain. Par isme **teen jaal** chhupe hain, jawab ke har hisse me ek: tie par kaunsa column, max kahan se shuru ho, aur tie par kaunsi row jeete. Code likhne se pehle chalo teeno dhoondh lete hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` scores wali `n` lines. **Line `r` row `r` hai**, aur row `r` ek player hai.
- **Har row** ke liye hum do numbers print karte hain: us row ka **sabse accha score** aur wo **pehla column** jahan wo aata hai.
- Saari rows ke baad hum **ek aur line** print karte hain: poore grid ke sabse acche score ki row aur column.
- Scores **negative ya zero** ho sakte hain. Kisi row ka sabse accha score negative ho sakta hai.
- Ties ke niyam hain. Row ke andar **pehla column** jeetta hai. Poore grid me **row-major kram ka pehla cell** jeetta hai: pehle chhoti row, aur ek hi row ke andar chhota column.
- Output rows aur columns ko **1 se** ginta hai. Hamare functions **0 se** ginte hain, aur harness 1 jodta hai.

Ye aakhri baat do baar kehne laayak hai. Functions 0 se indexes lautate hain, kyunki arrays aise hi kaam karte hain. Kahani players aur rounds ko 1 se ginti hai. `+ 1` harness karta hai, isliye hamare functions ko iske baare me kabhi sochna nahi padta.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int firstMaxIndex(const vector<int>& row) {
    int bestC = 0;
    // walk the row, move bestC when a better score appears
    return bestC;
}

pair<int, int> overallBest(const vector<vector<int>>& g, const vector<int>& cols) {
    int bestR = 0;
    int bestC = cols[0];
    // walk the rows, move (bestR, bestC) when a better row appears
    return {bestR, bestC};
}
```

Loops abhi nahi pata. Par ye pata hai ki andar kya jaata hai aur bahar kya aata hai. `firstMaxIndex` ek row leta hai aur ek column lautata hai. `overallBest` grid aur saari rows ke jawab leta hai, aur ek pair lautata hai. Java me pair lambai 2 ka `int[]` hai; Python me ek tuple.

> **Note:** Harness pehle har row ke liye `firstMaxIndex` bulata hai, aur uske baad hi `overallBest`. Isliye `overallBest` ko rows dobara dhoondhni nahi padti: `cols[r]` pehle se batata hai ki row `r` ka best kahan hai.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 column hota hai.
- Kitna bada ho sakta hai? **500 rows, 500 columns tak, aur zyada se zyada 5·10^4 cells.**
- Kya ye hamesha square hai? **Nahi**. `n` aur `m` alag ho sakte hain.
- Kya ek row me sirf ek cell ho sakta hai? **Haan**, jab `m = 1` ho. Tab wahi cell apni row ka best hai.

### Scores ke baare me sawaal

- Kya score negative ho sakta hai? **Haan**. Galat jawab points kaat'te hain.
- Kya score 0 ho sakta hai? **Haan**.
- Kya poori row negative ho sakti hai? **Haan**. Aur tab uska sabse accha score bhi negative hai.
- Score kitna bada hai? **-10^9 se 10^9 tak.** 32-bit `int` ise rakh leta hai, kyunki uski seema lagbhag 2.1·10^9 hai, aur hum scores jodte nahi, sirf tulna karte hain.
- Kya ek row ke do scores barabar ho sakte hain? **Haan**. Aur do rows ka sabse accha score bhi barabar ho sakta hai.

> **Note:** "Kya values negative ho sakti hain?" wahi sawaal hai jo max ko 0 se shuru karne ki aadat khatam karta hai. Agar jawab haan hai, to max ko data ki ek asli value se shuru hona chahiye.

### Output ke baare me sawaal

- `n + 1` lines. Pehli `n` lines me se har ek me ek score aur 1 se gina column hai. Aakhri line me ek row aur ek column, dono 1 se.
- Kya jawab hamesha hota hai? **Haan**. Har row me kam se kam ek score hai, isliye har row ka ek best hai, aur grid ka ek best cell hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain. Har ek ke liye hum input grid aur ummeed wali lines likhte hain.

```text
4 4
5 -2 9 9        9 3
-7 -3 -3 -8     -3 2
4 12 1 12   ->  12 2
6 0 12 3        12 3
                3 2
```

**Kyun ye example?** Isme teeno jaal ek saath hain. Row 1 me uske max ka tie hai (columns 3 aur 4). Row 2 poori negative hai. Aur sabse accha score `12` do alag rows me aata hai, isliye overall jawab ko bhi tie ka niyam chahiye. Ye itna chhota hai ki dimaag me rahe.

```text
2 1
-5              -5 1
-5          ->  -5 1
                1 1
```

**Kyun ye example?** Ek column, isliye har row me sirf ek score hai. Dono rows ka score barabar hai, aur negative hai. Overall jawab pehli row, `1 1`, hona chahiye.

```text
3 3
9 1 1           9 1
1 1 1       ->  1 1
1 1 9           9 3
                1 1
```

**Kyun ye example?** Pehli aur aakhri row ka top score barabar hai. Jo code tie par baad wali row ko jeetne deta hai, ya sirf aakhri row dekhta hai, wo yahan `1 1` ki jagah `3 3` print karta hai.

```text
1 1
5           ->  5 1
                1 1
```

**Kyun ye example?** Sabse chhota grid. Ek cell apni row ka bhi best hai aur grid ka bhi. Hamare loops zero baar chalne par bhi ek asli jawab lautayein.

Haath se chalane ke liye hum pehla example lenge, kyunki ye har jaal dhakta hai.

Kuch observations:

- Ek row ka best purani "array ka max" samasya hai, ek badlav ke saath: hum lautate hain ki max **kahan** hai, sirf kya hai ye nahi.
- Agar hum sabse acche score ka **column** rakhein, to score bhi pata hai: wo `row[bestC]` hai. To ek variable kaafi hai.
- "Tie par pehla" ka matlab: sirf tab hilo jab score **strictly bada** ho. Barabar score hume nahi hilana chahiye.
- Row-major kram wahi kram hai jisme hum grid padhte hain: row 0 left se right, phir row 1, aur aage. To agar hum rows ko kram se chalein aur sirf strictly badi value par hilein, to us kram ka pehla cell apne aap jeetta hai.
- Grid ka best cell hamesha kisi row ka best cell hota hai. Isliye `overallBest` ko sirf `n` values milani hain, har row ki ek: `g[r][cols[r]]`.

### Brute force

Sabse seedha idea wo auzaar use karta hai jo hum jaante hain. Har row ke liye library function se sabse badi value nikalo, phir row me dobara wo pehli jagah dhoondho jahan wo aati hai. Poore grid ke liye har cell row-major kram me likho, sabse badi value nikalo, aur wo pehla cell lo jisme wo hai.

```python
for r in range(n):
    top = max(g[r])
    print(top, g[r].index(top) + 1)

cells = [(g[r][c], r, c) for r in range(n) for c in range(m)]
top = max(v for v, _, _ in cells)
for v, r, c in cells:
    if v == top:
        print(r + 1, c + 1)
        break
```

Ye sahi hai. `index` pehli jagah lautata hai, isliye row ke andar tie ka niyam sahi hai, aur list `cells` row-major kram me hai, isliye pehla match grid ke liye sahi cell hai.

Par kaam dekho. Har row do baar chalti hai: ek baar `max` se aur ek baar `index` se. `cells` banane ke liye poora grid phir chalta hai, `top` dhoondhne ke liye ek baar aur, aur pehla match dhoondhne ke liye ek baar aur. Aur `cells` har cell ki copy rakhta hai. 5·10^4 cells par ye ab bhi tez chalta hai, isliye yahan brute force bahut dheema nahi hai. Iski asli dikkat alag hai: ye tie ke niyam library calls ke andar chhupa deta hai. Interview me hume dikhana hai ki hum jaante hain ki pehla **kyun** jeetta hai, aur C ya Java me `index` haath me na ho, aisa bhi ho sakta hai. Chalo loops khud likhte hain.

### Optimal

**Hissa 1: ek row ka pehla max.** Hum `bestC` ko column 0 se shuru karte hain. Column 0 me ek asli score hai, isliye ye shuruaat tab bhi safe hai jab har score negative ho. Phir hum baaki row chalte hain aur `bestC` ko sirf tab hilate hain jab strictly bada score dikhe.

```python
def first_max_index(row):
    best_c = 0
    for c in range(1, len(row)):
        if row[c] > row[best_c]:
            best_c = c
    return best_c
```

Chalo hamare example ki row 0, `5 -2 9 9`, par haath se chalate hain, index 0 se shuru karke:

- `best_c = 0`, to ab tak ka best `row[0] = 5` hai.
- `c = 1`: `-2 > 5`? Nahi. `best_c` `0` hi rehta hai.
- `c = 2`: `9 > 5`? Haan. `best_c = 2`.
- `c = 3`: `9 > 9`? Nahi, dono barabar hain. `best_c` `2` hi rehta hai.

To jawab column `2` hai, jise harness round `3` ki tarah print karta hai. Tie sirf `>` se sambhal gaya; uske liye humne koi extra code nahi likha.

Ab row 1, `-7 -3 -3 -8`:

- `best_c = 0`, ab tak ka best `-7`.
- `c = 1`: `-3 > -7`? Haan. `best_c = 1`.
- `c = 2`: `-3 > -3`? Nahi. `1` hi rehta hai.
- `c = 3`: `-8 > -3`? Nahi. `1` hi rehta hai.

Jawab column `1` me `-3` hai, jo round `2` ki tarah print hota hai. Ek negative best score, aur kuch khaas nahi karna pada.

Row 2, `4 12 1 12`: `best_c` `c = 1` par `1` par chala jaata hai, aur wahin rehta hai, kyunki doosra `12` sirf barabar hai. Row 3, `6 0 12 3`: `best_c` `c = 2` par `2` par chala jaata hai. To `cols = [2, 1, 1, 2]`.

**Hissa 2: grid ka best cell.** Ab hum har row ki ek value milate hain: row `r` ka best `g[r][cols[r]]` hai. Hum row 0 se shuru karte hain, jo ek asli row hai, aur baaki rows kram se chalte hain. Hum sirf strictly badi value par hilte hain.

```python
def overall_best(g, cols):
    best_r = 0
    best_c = cols[0]
    for r in range(1, len(g)):
        c = cols[r]
        if g[r][c] > g[best_r][best_c]:
            best_r = r
            best_c = c
    return best_r, best_c
```

Hamare example par haath se, `cols = [2, 1, 1, 2]` ke saath:

- Shuruaat: `best_r = 0`, `best_c = 2`, sabse acchi value `g[0][2] = 9`.
- `r = 1`: row 1 ka best `g[1][1] = -3` hai. `-3 > 9`? Nahi.
- `r = 2`: row 2 ka best `g[2][1] = 12` hai. `12 > 9`? Haan. `best_r = 2`, `best_c = 1`.
- `r = 3`: row 3 ka best `g[3][2] = 12` hai. `12 > 12`? Nahi, ye sirf barabar hai. Hum row 2 par hi rehte hain.

Jawab row `2`, column `1` hai, jo `3 2` ki tarah print hota hai. Ye milta hai.

Ye row-major kram ka pehla cell kyun hai? Kyunki do tarah ke ties ho sakte hain, aur dono sambhal liye gaye. Row ke **andar** ka tie `firstMaxIndex` hal karta hai, jo pehla column rakhta hai. Rows ke **beech** ka tie yahan hal hota hai, kyunki barabar value wali baad ki row hume nahi hilati. Kisi pehle ki row me top value wala koi bhi cell pehle chuna jaata, aur usi row me pehle aane wala top value ka cell wahi hai jis par `cols[r]` pehle se ishaara karta hai.

Chalo jo mila uska recap karte hain:

1. Sirf value nahi, ek **position** rakho. Value hamesha `row[bestC]` hai.
2. **Asli data se shuru karo**: column 0, row 0. Number 0 se kabhi nahi.
3. Sirf **strictly bada** hone par hilo. Wo ek `>` hume "pehla jeetta hai" muft me deta hai.

Ab galat raste dekhte hain, kyunki ye samasya zyaadatar unhi ke baare me hai.

**Galat raasta 1: `>` ki jagah `>=`.** Ye bekhatar lagta hai: "bada ya barabar, kya fark?" Row 0, `5 -2 9 9`, par kadam `c = 3` ab poochhta hai `9 >= 9`, jo sach hai, to `best_c` `3` par chala jaata hai. Hum round `3` ki jagah `4` print karte hain. Overall kadam par `12 >= 12` hume row 3 par le jaata hai, aur hum `3 2` ki jagah `4 3` print karte hain. **Seekh: tie par `>` pehla rakhta hai aur `>=` aakhri. Wo chuno jo statement maangta hai.**

**Galat raasta 2: max ko 0 se shuru karna.** Bahut log `best = 0` likhte hain aur phir `if row[c] > best`. Row 1, `-7 -3 -3 -8`, par koi score 0 se bada nahi, isliye `best` 0 rehta hai aur column apni shuruaat par. Hum `0 1` print karte hain: 0 ka ek score jo kisi ne banaya hi nahi. **Seekh: max pehli asli value se shuru hota hai, kisi gadhe hue number se nahi.**

**Galat raasta 3: overall jawab bache hue variables se padhna.** Kuch code har row ka best variables `best` aur `bestC` se nikalta hai, unhe har row ki shuruaat me reset karta hai, aur loop ke baad `n` aur `bestC + 1` aise print karta hai jaise wo poore grid ka jawab ho. Par loop ke baad wo variables sirf **aakhri** row rakhte hain. Hamare example par ye `4 3` print karta hai. Ye tabhi sahi hai jab sabse accha score sanyog se aakhri row me ho, isiliye ye kuch tests paar karke bhi galat reh sakta hai. **Seekh: jo value poore grid ki hai, use apna variable chahiye, jo row loop se pehle set ho aur sirf behtar row se badle.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `firstMaxIndex` `bestC` ko 0 se shuru karta hai, jo ek asli column hai? Haan.
- Kya uska loop `c = 1` se shuru hota hai, kyunki column 0 pehle se ab tak ka best hai? Haan. `m = 1` par loop zero baar chalta hai aur 0 lautata hai, jo sahi hai.
- Kya **dono** functions me tulna `>` hai, `>=` nahi? Haan.
- Kya `overallBest` row 0 aur `cols[0]` se shuru hota hai, aur rows ko 1 se kram me chalta hai? Haan.
- Kya hum 0 se indexes lautate hain aur 1 harness ko jodne dete hain? Haan.
- C++ aur Java me kya hum `int` use karte hain? Haan: scores 32 bits me aate hain aur hum sirf unki tulna karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain. Har row ke andar dekho ki `best_c` kab hilta hai aur kab tie use chhod deta hai; phir dekho ki `overall_best` sirf ek baar hilta hai.

[[visual:max-in-each-row-dry-run]]

### Time complexity kya hai?

`firstMaxIndex` apni row ka har cell ek baar dekhta hai, aur har row ke liye ek baar bulaya jaata hai, isliye saari rows milkar `O(n · m)` leti hain. `overallBest` har row ki ek value dekhta hai, isliye ye `O(n)` leta hai. Kul Time complexity `O(n · m)` hai, aur isse behtar nahi ho sakta, kyunki sabse accha score kisi bhi cell me ho sakta hai, isliye har cell kam se kam ek baar padhna hi padega.

### Space complexity kya hai?

Array `cols` ke liye `O(n)` extra. Grid khud input hai. Brute force ke ulat, hum use kabhi copy nahi karte aur saare cells ki list nahi banate.

### Dilchasp observations

- Sabse acchi value ka **index** rakhna value rakhne se zyada taakatwar hai. Index se value wapas mil jaati hai, par sirf value se index nahi milta.
- `>` aur `>=` ke beech ka chunaav hi poora tie ka niyam hai. Ye ek character hai, isliye galat karna aasan hai aur theek karna bhi.
- Rows ke results dobara kaam aate hain. `overallBest` grid ko phir se nahi chalta, kyunki grid ka best kisi row ka best hona hi chahiye. Pehle chhota hissa hal karke us par banana ek rakhne laayak aadat hai.
- Row-major kram bas padhne ka kram hai. Jab loop cells ko isi kram me dekhta hai aur pehla strictly behtar rakhta hai, to "row-major kram me pehla" muft me milta hai.
- Output 0 se aur 1 se ginti ko milata hai. Saare `+ 1` ek jagah, harness me, rakhne se hamare functions array indexes me hi reh paate hain.

### Aam galtiyan

- Row scan me `>=` use karna, jo sabse acche score ka **aakhri** column print karta hai.
- Overall tulna me `>=` use karna, jo barabar best scores me se **aakhri** row chunta hai.
- Sabse acche score ko 0 se shuru karna, jo un rows ko tod deta hai jinke saare scores negative hain.
- Grid ke liye alag best rakhne ki jagah aakhri row ke variables se overall jawab print karna.
- `+ 1` bhool jaana, ya use do baar jodna. Hamare functions 0 se indexes lautate hain; harness ek baar 1 jodta hai.
- Loops me `n` aur `m` mila dena. Rows `n - 1` tak jaati hain, columns `m - 1` tak.

### Hamare tests kaunse edge cases jaanchte hain

1 × 1 grid, ek row, ek column, har score barabar, har score 0, sirf negative scores wali rows, sabse chhota score `-1000000000` aur sabse bada `1000000000`, rows ke andar ties (kai rows me unka max do baar), rows ke beech ties (top score pehli aur aakhri row me), aise grids jahan overall best aakhri row me hai aur aise jahan pehli me, aur 5·10^4 cells wale grids.

### Interview follow-ups

- "Ab har row me max ka **aakhri** column print karo." `firstMaxIndex` me ek `>` ko `>=` me badlo. Ye wahi character hai jiske baare me hum saavdhan the, ab jaan-boojhkar.
- "Iske bajaay har **column** ka sabse accha score print karo." Loops badlo: `c` fix karo, `r` chalao. Tie ka niyam "pehli row" ban jaata hai.
- "Grid ka doosra sabse accha score dhoondho." Do values rakho, best aur second best, aur chalte hue dono update karo. Ties ke baare me saaf raho: kya best ki doosri copy bhi second best hai?
- "Kya ek hi pass me, bina `cols` array ke, kar sakte ho?" Haan: row `r` scan karte waqt row khatam hote hi uska best tumhare paas hai, to use wahin grid ke best se milao. Time `O(n · m)` hi rehta hai; sirf extra array chala jaata hai.

**Reflection se nayi seekh purane idea se judti hai: array ka max, jo hum achhi tarah jaante hain, ek position wala max ban jaata hai; aur wahi position, strict `>` ke saath, har "kaunsa pehle aata hai" sawaal ka jawab deti hai.**
