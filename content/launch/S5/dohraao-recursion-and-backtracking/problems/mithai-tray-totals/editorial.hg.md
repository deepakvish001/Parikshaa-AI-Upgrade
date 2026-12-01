## Samasya

**`r × c` slots (`r, c ≤ 5`) ki tray ke har slot me 1 se 9 pieces hain. Har row total aur har column total diya hai; wo trays gino jo sab se mel khaati hain.**

```text
Input    Output
2 2      2
3 4
4 3
```

Row 1 ko 2 slots me 3 pieces chahiye: `1 2` ya `2 1`. Row 2 ko 4: `1 3`, `2 2` ya `3 1`. Rows ke in 6 jodon me se sirf `1 2 / 3 1` aur `2 1 / 2 2` column totals 4 aur 3 bhi dete hain.

## Samasya samjho

Turant code par mat koodo. Ye revision ki samasya hai, to pehle limits padho aur poochho ki wo kis tool ki taraf ishaara karti hain. Ek tray me zyada se zyada 25 slots hain, har ek me 9 vikalp. Ye `9^25` hai, lagbhag `7 · 10^23` bharaav: koi computer sab nahi aazma sakta. Par shabd "har fit hone wali tray gino" aur chhota board kehte hain **backtracking**: ek baar me ek slot bharo, aur adhoori tray ko **jaise hi wo poori na ho sake** chhod do. Ye doosra hissa, jaldi chhodna, **pruning** hai, aur yahan yahi sab kuch tay karta hai.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab kuch tay karte hain: "kya koi slot khaali ho sakta hai?", "agar row totals aur column totals ka jod ek na ho to?" aur "jawab kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Har slot me **kam se kam 1 aur zyada se zyada 9** pieces hain. **Koi slot khaali nahi.**
- Har **row** ko apna total **theek** chhoona hai, aur har **column** ko bhi.
- Do trays alag hain agar **koi bhi slot** alag ho. Hum trays ginte hain, numbers ke sets nahi.
- Agar kuch fit nahi hota, to jawab **0** hai.
- Statement zyada se zyada **`2 · 10^5` adhoori trays** ka vaada karta hai jo abhi poori ho sakti hain. Ye ek **saavdhaan** search ke baare me vaada hai, har search ke baare me nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int fill(int cell) {
    // all slots filled: this tray fits, return 1
    // i = cell / c, j = cell % c
    // which values d can this slot take so that row i and column j can still be finished?
    // for each such d: add d to the row and column sums, total += fill(cell + 1), take d away
    // return total
}
```

Har line abhi nahi pata. Par shape pata hai: **choose, explore, unchoose**, har level par ek slot, neeche jaane se pehle ek check ke saath.

### Input ke baare me sawaal

- Tray kitni badi hai? **Zyada se zyada 5 rows aur 5 columns.** Ye ek akeli row ya ek akela slot bhi ho sakti hai.
- Totals ki range kya hai? `c` slots ki row me **`c` se `9c` tak** pieces hote hain, to har row total isi range me hai. Columns ke liye bhi yahi, `r` ke saath.
- Kya row totals aur column totals ka jod hamesha ek hai? **Nahi.** Dono poori tray ke pieces jodte hain, to agar alag hain, koi tray fit nahi hoti: jawab 0 hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? Har fit hone wali tray ek adhoori tray bhi hai, poori wali. To jawab zyada se zyada **`2 · 10^5`** hai. `int` kaafi hai.
- Kya trays print karni hain? **Nahi**, sirf kitni hain.

> **Note:** Statement ka vaada maayne rakhta hai. Dheele totals wali 25 slots ki tray ke `2 · 10^5` se kahin zyada bharaav ho sakte hain, aur tab list banane wali koi search khatam nahi hoti. Tests aise bane hain ki saavdhaan search tez ho. Hamara kaam **wahi** saavdhaan search **banna** hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
r = 2, c = 2, rows 3 4, columns 4 3   ->  2
```

**Kyun ye example?** Ye pehla sample hai, itna chhota ki poori search bana sakein. Pehla slot 1 ya 2 ho sakta hai, aur uske baad har slot **forced** hai: row ka aakhri slot aur column ka aakhri slot, dono me sirf ek value bachti hai.

```text
r = 2, c = 2, rows 18 2, columns 10 10   ->  1
```

**Kyun ye example?** Row 1 ko 2 slots me 18 chahiye, to dono 9 hain. Row 2 ko 2 chahiye, to dono 1 hain. Totals har slot ko tay kar dete hain. Achhi search ko ye turant dikhna chahiye: pehle slot ko kam se kam `18 − 9 = 9` chahiye, aur zyada se zyada 9.

```text
r = 2, c = 2, rows 3 4, columns 4 4   ->  0
```

**Kyun ye example?** Rows ka jod 7 hai aur columns ka 8. Koi tray fit nahi hoti. Jo search sirf row poori hone par jaanchti hai wo ye pata karne se pehle saari rows aazma leti hai; saavdhaan search aakhri aazmaye slot par hi fail hoti hai, aur kabhi door nahi jaati.

Kuch observations:

- Hum slots ko **row-major order** me bharte hain: row 0 baayen se daayen, phir row 1, aur aage. Slot `cell` row `cell / c` aur column `cell % c` me hai.
- Jab hum slot `(i, j)` bharte hain, row `i` me is slot ke **baad** **`kr = c − 1 − j`** khaali slots bachte hain, aur column `j` me **`kc = r − 1 − i`**.
- Wo `kr` khaali slots **kam se kam `kr`** pieces rakhenge (har ek me ek) aur **zyada se zyada `9 · kr`** (har ek me nau). Beech ka har number bhi mumkin hai.
- To is slot ke baad row ko abhi bhi `rowNeed − rowSum − d` chahiye, aur ye `kr` aur `9 · kr` ke beech hona chahiye. Column ke liye bhi yahi.

### Brute force

Pehla idea: har slot me har digit aazmao aur end me totals jaancho. Ye `9^(r·c)` trays hain, lagbhag 8 slots ke upar bekaar.

Behtar brute force tray ko **ek poori row ek baar me** bharta hai. Har row ke liye sahi row total wale `c` digits ke saare chunaav list karo. Phir rows ka har combination aazmao, aur end me columns jaancho:

```python
from itertools import product
rows_ok = [[t for t in product(range(1, 10), repeat=c) if sum(t) == row_need[i]] for i in range(r)]

def go(i, cols):
    if i == r:
        return 1 if list(cols) == col_need else 0
    return sum(go(i + 1, tuple(a + b for a, b in zip(cols, t))) for t in rows_ok[i])
```

Ye sahi hai, aur chhoti trays ke liye ekdum sahi judge hai. Par 5 slots aur total 25 wali row ke `3951` chunaav hain. Aisi paanch rows `3951^5` banati hain, lagbhag `10^18` combinations, aur columns sirf bilkul end me jaanche jaate hain.

**Natural dheema idea** beech me hai: slot by slot bharo, saare 9 digits aazmao, aur row ko **row poori hone par** aur column ko **uska aakhri slot bharne par** jaancho. Ye asli backtracking search hai, aur sahi hai. Chalo iski calls ko saavdhaan search se milate hain:

```text
test                                   check when full   careful bounds
sample 1 (2 x 2)                       16                9
sample 2 (3 x 3)                       2655              810
a 5 x 5 tray of 1s and 2s (13214 ways) 94071777          133009
```

5 × 5 tray par dheemi search lagbhag **94 million** calls karti hai, C++ me bhi ek second se zyada. Saavdhaan search **133 thousand** karti hai. Itna farak kyun? Row ko sirf poori hone par jaanchne se pehli chaar rows har us tareeke se bhar di jaati hain jo rows me fit ho, bina poochhe ki columns abhi bhi pahunch sakte hain ya nahi. Unme se zyaadatar rows fail hoti hain, par sirf tab jab aakhri row aati hai.

Dheemi search apna time theek kahan khoti hai? Ek row ke andar dekho. Ye 5 me se har slot me saare 9 digits aazmati hai aur row ko sirf end me jaanchti hai, to har baar row shuru karne par ye `9 + 9^2 + … + 9^5`, lagbhag 66 thousand adhoori rows se guzarti hai, total chhoone wali kuch darjan dhoondhne ke liye. 1s aur 2s ki tray par row total 7 ya 8 hai, aur 1 se 9 ki bas mutthi bhar rows wahan pahunchti hain, to wo lagbhag poori sair bekaar hai. Phir fit hone wali har row agli row ke liye wahi sair dobara shuru karti hai. Columns sirf aakhri row me parkhe jaate hain, to wo rows bhi poori phailayi jaati hain jo kisi column ko namumkin bana deti hain. Do saste sawaal, line ke end ki jagah har slot par poochhe gaye, isme se lagbhag sab hata dete hain: "kya row pehle se bahut bhari ya bahut khaali hai?" aur "kya column?"

### Optimal

Chalo **har slot par row aur column dono** observations wali seemaon se jaanchte hain. Slot `(i, j)` ke baad row me `kr` aur column me `kc` slots bache hon, to value `d` ko ye maanna hoga:

```text
kr <= rowNeed[i] - rowSum[i] - d <= 9 * kr
kc <= colNeed[j] - colSum[j] - d <= 9 * kc
1  <= d <= 9
```

`d` ko ek taraf le jao, aur allowed values ek range banati hain:

- **`lo = max(1, rowNeed − rowSum − 9·kr, colNeed − colSum − 9·kc)`**
- **`hi = min(9, rowNeed − rowSum − kr, colNeed − colSum − kc)`**

Agar `lo > hi`, to slot ke paas koi value nahi aur loop nahi chalta: wo branch prune ho gayi. Warna `lo` se `hi` tak har `d` row aur column dono ko poora hone layak rakhta hai.

Ab **leap of faith**. `fill(cell)` maanta hai ki slots `0` se `cell − 1` bhare hain, `rowSum` aur `colSum` taaza hain. Ye `fill(cell + 1)` par bharosa karta hai ki wo agle slot se tray poori karne ka har tareeka ginega:

- **Base case:** `cell == r · c`. Har slot bhara hai. **1** lautao.
- **Warna:** `lo` aur `hi` nikaalo; us range ke har `d` ke liye: `d` ko `rowSum[i]` aur `colSum[j]` me jodo, `fill(cell + 1)` total me jodo, phir `d` wapas nikaalo.

```python
def fill(cell):
    if cell == r * c:
        return 1
    i, j = divmod(cell, c)
    kr = c - 1 - j
    kc = r - 1 - i
    lo = max(1, row_need[i] - row_sum[i] - 9 * kr, col_need[j] - col_sum[j] - 9 * kc)
    hi = min(9, row_need[i] - row_sum[i] - kr, col_need[j] - col_sum[j] - kc)
    total = 0
    for d in range(lo, hi + 1):
        row_sum[i] += d
        col_sum[j] += d
        total += fill(cell + 1)
        row_sum[i] -= d
        col_sum[j] -= d
    return total
```

Base case par poori tray hamesha fit kyun hoti hai? Row `i` ka aakhri slot dekho: wahan `kr = 0`, to `lo` aur `hi` dono me `rowNeed − rowSum` aata hai, aur `lo ≤ d ≤ hi` `d` ko **theek** utna banne par majboor karta hai jitna row ko abhi chahiye. Har column ke aakhri slot par bhi yahi hota hai, jahan `kc = 0`. To jab search base case tak pahunchti hai, har row aur har column exact hai. Hume kabhi aakhri check nahi chahiye.

Prune surakshit kyun hai? Ye `d` ko sirf tab chhodta hai jab row ya column ka baaki hissa apne total tak **nahi** pahunch sakta, saare 1s ya saare 9s ke saath bhi. Fit hone wali har tray is slot par aisi value use karti hai jo dono ko poora hone layak chhode, to wo `[lo, hi]` ke andar hai. Koi fit hone wali tray nahi chhoot-ti.

Har tray ek hi baar kyun gini jaati hai? Tray `r · c` values ki ek list hai. Search us tak ek raaste se pahunchti hai, har level par ek value chun kar, aur har level ek slot tay karta hai. To ginti exact hai.

Dhyaan do ki seema **akeli ek line ke liye exact** hai: `kr` khaali slots wali row `kr` se `9 · kr` tak koi bhi total chhoo sakti hai. Par rows aur columns slots share karte hain, to adhoori tray dono checks paar karke bhi baad me mar sakti hai. Prune **zyaadatar** dead ends hataata hai, sab nahi. Isiliye statement "abhi bhi poori ho sakne wali adhoori trays" ko isi niyam se ginta hai, "asli trays ki adhoori trays" se nahi.

Ab pehle sample ka poora recursion tree banate hain. Rows `3 4`, columns `4 3`. Har line call, slot ki range, aur aazmayi value dikhati hai:

```text
fill(0)  slot (0,0): kr 1, kc 1   lo max(1, 3-9, 4-9) = 1, hi min(9, 3-1, 4-1) = 2
  d = 1: fill(1)  slot (0,1): kr 0, kc 1   lo = hi = 3-1 = 2 (column: 3-9 .. 3-1 ok)
    d = 2: fill(2)  slot (1,0): kr 1, kc 0   lo = hi = 4-1 = 3
      d = 3: fill(3)  slot (1,1): kr 0, kc 0   lo = hi = 4-3 = 1
        d = 1: fill(4)  base case: 1 2 / 3 1, returns 1
  d = 2: fill(1)  slot (0,1): lo = hi = 3-2 = 1
    d = 1: fill(2)  slot (1,0): lo = hi = 4-2 = 2
      d = 2: fill(3)  slot (1,1): lo = hi = 4-2 = 2
        d = 2: fill(4)  base case: 2 1 / 2 2, returns 1
fill(0) returns 1 + 1 = 2
```

9 calls, aur ek bhi dead end nahi: seemayein itni kasi thi ki har branch asli tray tak pahunchi. Ye rahe pehli tray tak ke stack frames, neeche wale frame se upar wale tak:

```text
step 1  [f(0)]                            slot (0,0) = 1, rowSum 1 0, colSum 1 0
step 2  [f(0), f(1)]                      slot (0,1) = 2, rowSum 3 0, colSum 1 2
step 3  [f(0), f(1), f(2)]                slot (1,0) = 3, rowSum 3 3, colSum 4 2
step 4  [f(0), f(1), f(2), f(3)]          slot (1,1) = 1, rowSum 3 4, colSum 4 3
step 5  [f(0), f(1), f(2), f(3), f(4)]    base case: return 1
```

Wapas aate waqt har frame apni value phir nikaal leta hai, to jab `fill(0)` `d = 2` aazmata hai, sums wapas `0 0` aur `0 0` hain.

Chalo ek aise slot ka bhi hand run karte hain jahan row nahi, **column** tay karta hai. Doosra example lo, rows `18 2`, columns `10 10`, slot `(0, 0)` par:

```text
row:    18 - 0 - 9*1 = 9 <= d <= 18 - 0 - 1 = 17
column: 10 - 0 - 9*1 = 1 <= d <= 10 - 0 - 1 = 9
digit:  1 <= d <= 9
range:  max(1, 9, 1) = 9 .. min(9, 17, 9) = 9
```

Sirf `d = 9`. Phir slot `(0, 1)` apni row se 9 par forced hai, slot `(1, 0)` apne column se 1 par, aur slot `(1, 1)` 1 par. Ek tray, 5 calls me mili.

Doosre sample, rows `6 15 24` aur columns `12 15 18`, me 76 trays hain. Chalo unme se ek, `1 2 3 / 4 5 6 / 7 8 9`, tak ka raasta dekhte hain, aur har slot ki range likhte hain jab search wahan pahunchti hai:

```text
slot    kr  kc  range   chosen
(0,0)   2   2   1..4    1
(0,1)   1   2   1..4    2
(0,2)   0   2   3..3    3
(1,0)   2   1   2..9    4
(1,1)   1   1   4..9    5
(1,2)   0   1   6..6    6
(2,0)   2   0   7..7    7
(2,1)   1   0   8..8    8
(2,2)   0   0   9..9    9
```

Dekho ranges kaise chalti hain. Row 0 ko sirf 6 chahiye, to uska pehla slot zyada se zyada `6 − 2 = 4` ho sakta hai: baaki do slots ko kam se kam ek-ek piece chahiye. Har row ke aakhri column me ek value hai. Poori aakhri row columns se forced hai, kyunki wahan `kc = 0`. 9 me se sirf 4 slots asli chunaav hain.

Aur teesra example, rows `3 4`, columns `4 4`. Search aakhri slot `(1, 1)` tak bilkul pehle sample jaisi chalti hai. Pehle raaste par row `4 − 3 = 1` chahti hai aur column `4 − 2 = 2`. To `lo = 2`, `hi = 1`: khaali. Doosra raasta bhi aise hi khatam hota hai. Koi tray nahi, aur jawab 0 hai. In chhoti trays me saavdhaan search bhi sirf end me marti hai, par badi trays par yahi check branches ko upar hi kaat deta hai.

> **Note:** time = calls × har call ka kaam. Saavdhaan search ki har call apne loop ke alawa `O(1)` kaam karti hai, aur loop ka har chakkar ek call karta hai. To time lagbhag check paar karne wali adhoori trays ki ginti hai, yahan zyada se zyada `2 · 10^5`. Kamzor checks wali search kahin zyada adhoori trays dekhti hai, aur wo farak, hamare ek test par 133 thousand banaam 94 million, hi poori samasya hai.

Ab galat mod. Chaar hain, aur har ek aisi galti hai jo learners sach me karte hain.

**Galat mod 1: sirf line poori hone par jaanchna.** Ye upar wala natural dheema idea hai. Ye sahi hai, to har chhota test paar karta hai, aur backtracking jaisa lagta hai. Par hamare 5 × 5 tests par ye lagbhag `10^8` se lekar kai `10^8` calls karta hai, aur time khatam ho jaata hai. **Seekh: jo check line poori hone tak rukta hai wo search ko badi adhoori trays banane deta hai jo bahut pehle hi barbaad thi. Har slot par poochho: "kya ye row aur ye column abhi bhi apne totals tak pahunch sakte hain?"**

**Galat mod 2: khaali slot ki ijaazat.** Koi range 0 se likhta hai, ya maan leta hai ki row ka baaki hissa 0 pieces rakh sakta hai (`− kr` ke bina `hi = rowNeed − rowSum`). Tab khaali slot wali trays gin li jaati hain, aur seemayein aisi adhoori trays ko jaane deti hain jinhe baad me khaali slots chahiye. Pehla sample hi dikhata hai: 0 allowed ho to `0 3 / 4 0` bhi fit hoti hai. **Seekh: value ki range statement se code me utaaro, dono sire: yahan 1 aur 9.**

**Galat mod 3: maujooda slot ko abhi bhi khaali ginna.** Koi `c − 1 − j` ki jagah `kr = c − j` likhta hai. Ab seema row ke baaki hisse se, jo uski soch se ek slot chhota hai, kam se kam ek piece zyada maangti hai. Row ke aakhri slot par `kr` 0 ki jagah 1 hai, to slot se aise slot ke liye jagah chhodne ko kaha jaata hai jo hai hi nahi, aur exact value kat jaati hai. Bahut si fit hone wali trays kho jaati hain. **Seekh: jab seema "baaki" ki baat kare, to soch-samajh kar tay karo ki maujooda item usme hai ya nahi, aur use aakhri slot par jaancho, jahan "baaki" khaali hai.**

**Galat mod 4: rows jaanchna aur columns bhoolna.** Koi har slot ko uski row se baandhta hai, jisse har row exact hoti hai, aur column totals ko kabhi nahi dekhta. Tab ginti sahi rows wali trays ki hai, columns kuch bhi. Pehle sample ke liye ye 2 ki jagah 6 print karta hai. **Seekh: statement ki har shart list karo aur code ki us line par ungli rakho jo har ek ko jaanchti hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `kr` aur `kc` is slot ke **baad** wale slots ginte hain? Haan, `c − 1 − j` aur `r − 1 − i`.
- Kya range **1** se shuru aur **9** par khatam hoti hai? Haan, dono `max` aur `min` ke andar hain.
- Kya range me row aur column **dono** ki seemayein hain? Haan, `lo` me do terms aur `hi` me do.
- Kya `rowSum` aur `colSum` ka har badlaav call ke baad **undo** hota hai? Haan.
- Kya base case aakhri check ke **bina** 1 lautata hai? Haan, forced aakhri slots har line ko exact banate hain.
- Kya depth surakshit hai? Zyada se zyada 26 frames.
- Kya jawab ka type kaafi bada hai? Haan, zyada se zyada `2 · 10^5`, to `int` chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Dekho har slot ki range kaise ek value tak sikudti hai, aur do trays kaise gini jaati hain.

[[visual:mithai-tray-dry-run]]

### Time complexity kya hai?

Saavdhaan search check paar karne wali har adhoori tray ke liye ek call karti hai, aur har call apne loop ke alawa `O(1)` kaam karti hai. To iski Time complexity `O(P)` hai, jahan `P ≤ 2 · 10^5` aisi adhoori trays ki ginti hai, jaisa statement vaada karta hai. Vaade ke bina aisi ginne wali search worst case me exponential hai: wo kabhi apni gini trays ki ginti se tez nahi ho sakti. Check-when-full search bhi exponential hai, aur hamare tests par kahin badi: kai `10^8` calls tak.

### Space complexity kya hai?

Recursion `r · c + 1 ≤ 26` frames gehri hai. Hum `r` row sums aur `c` column sums rakhte hain. Ye `O(r · c)` hai, bahut chhota.

### Dilchasp observations

- **Har row aur har column ka aakhri slot forced hai**: uski range me theek ek value hai ya koi nahi. To 5 × 5 tray me asal me sirf `4 × 4 = 16` aazaad slots hain. Upar-baayen ka 4 × 4 block poori tray tay karta hai.
- Agar row totals aur column totals ke **jod alag** hain, to jawab 0 hai. Tum ise pehle jaanch kar turant 0 print kar sakte ho. Hamari search ise neeche-daayen slot par waise bhi pakad leti hai, par jaldi wala check ek achha extra prune hai.
- Tray ko karwat dene se (rows columns ban jaati hain) jawab nahi badalta. Isse search ki calls badal sakti hain, par `r, c ≤ 5` ke liye row-major order theek hai.
- `c` ya `9c` ka total poori row ko saare 1s ya saare 9s par baandh deta hai. Aisi rows search ko bahut chhota karti hain. Sirf 1 aur 2, ya sirf 8 aur 9 wale hamare tests dheeme idea ke liye sabse mushkil hain, kyunki bahut si rows bilkul aakhri row tak mumkin lagti hain.
- Kya hum nateeje yaad rakh sakte hain? Do adhoori trays jinka agla slot, maujooda row ka jod aur column sums ek hain, unke poore hone ke tareeke bilkul barabar hain. To `fill` ko `(cell, rowSum[i], colSum[0..c−1])` par memoize kiya ja sakta hai. Isse search dynamic programming ban jaati hai aur bahut bade jawab bhi ginti hai. Neeche 10 × 10 tray wale follow-up ke peeche yahi idea hai; is samasya ke liye pruned search kaafi hai.
- Seemayein pruning wale chapter ka hi idea hain: "best case me bhi, kya ye branch abhi bhi lakshya tak pahunch sakti hai?" Yahan best aur worst case nikaalna aasaan hai: saare 1s aur saare 9s.

### Khud kaise test karein

Row-by-row brute force ko chhoti trays par judge banao: 3 × 3 tak, ya 4 ki 2 rows, ya 2 ki 5 rows, random trays se liye random totals ke saath. Phir aisi trays jodo jinke totals mel nahi khaate (jawab 0), `c` ya `9c` totals wali trays, aur akeli rows aur akele columns. Speed ki samasya dekhne ke liye apna solution sirf 1s aur 2s wali 5 × 5 tray par time karo: saavdhaan search turant jawab deti hai, aur check-when-full search seconds leti hai. Ek global counter se apni calls ginna bhi madad karta hai. Agar tumhari saavdhaan search hamare kisi bhi tarah ke test par `2 · 10^5` se zyada calls kare, to koi seema jitni honi chahiye usse kamzor hai: kuch slots ke liye `lo` aur `hi` print karo aur haath ke hisaab se milao.

### Aam galtiyan

- Row ya column ko sirf poora hone par jaanchna.
- Slot ko 0 rakhne dena, ya bhoolna ki row ke baaki hisse ko har slot ke liye kam se kam ek piece chahiye.
- Maujooda slot ko khaali walon me ginna (`c − j`).
- Sirf row se baandhna aur columns bhoolna.
- Call ke baad `rowSum` aur `colSum` undo na karna.
- Base case par har column ka aakhri check jodna aur row bhoolna, ya ulta, jab seemayein hamse alag likhi hon.

### Hamare tests kaun se edge cases jaanchte hain

Ek akela slot jo fit hota hai aur ek jo nahi; ek akeli row aur ek akela column, jahan har slot forced hai; aise totals jo rows ko saare 1s ya saare 9s par baandhte hain; alag jod wale row aur column totals (jawab 0); 2191 tareekon wali 3 × 3 tray aur 3951 tareekon wali 5 × 2 tray; aur sirf 1s aur 2s, ya sirf 8s aur 9s wali 5 × 5 trays, jahan dheema idea lagbhag `10^8` ya zyada calls karta hai.

### Interview follow-ups

- "Har tray print karo." Tray ko grid me rakho, call se pehle `d` usme likho, aur base case par print karo. Ginti output ko seemit rakhti hai.
- "Saath hi, ek row ke do slots me ek hi number nahi ho sakta." Har row ka ek `used` mask jodo, aur seemayein kaso: row ka baaki hissa ab kam se kam sabse chhote bina-use digits ka jod rakhta hai, aur zyada se zyada sabse bade ka.
- "Tray 10 × 10 hai." Tab list banana bekaar hai. Row by row dynamic programming se gino, ab tak ke column sums ko state rakh kar; ya bade sizes ke liye aur advanced ginti se.
- "Bharne ka kaun sa kram search ko sabse chhota banata hai?" Sabse **kam** allowed values wala slot pehle bharo. Ye chapter 4 ki sudoku samasya ka most-constrained-first idea hai.

**Seekh: backtracking search me sawaal "kya ye adhoora jawab abhi bhi poora ho sakta hai?" har kadam par poochhne layak hai, sirf end me nahi. Jab sabse achha aur sabse bura poora hona nikaalna aasaan ho, to unhe agle chunaav ki range bana do, aur mari hui branches kabhi badhti hi nahi.**
