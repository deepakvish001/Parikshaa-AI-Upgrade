## Samasya

**Ek farsh rangeen tiles ka `n` by `m` grid hai, har tile par 1 lowercase letter. Ek stencil letters aur `?` ka `k` by `k` grid hai, jahan `?` kisi bhi tile par fit hota hai. Stencil ki un placements ko gino (bina ghumaaye, poori farsh par) jahan stencil ka har letter apne neeche wali tile ke barabar ho.**

```
Input:
6 5 2
rgrgb
grgrg
rgrgr
brgrg
rgbgr
grgrg
r?
?r

Output:
8
```

Stencil apne top-left par `r` aur bottom-right par `r` maangta hai; baaki 2 cells kuch bhi ho sakte hain. 6 by 5 farsh par 2 by 2 stencil rakhne ki 5 · 4 = 20 jagah hain, aur unme se 8 fit hoti hain.

## Samasya samjho

**Statement padhna.** Ye "har jagah jaancho" hai, dhyaan se kiye check ke saath. Limits batati hain kitne dhyaan se: `n` aur `m` 500 tak, `k` 50 tak. 451 · 451 tak placements, har ek me 2500 tak stencil cells: worst case me lagbhag 5·10^8 comparisons. Ye bahut hai, par C++ aur Java me theek hai agar har comparison sirf 1 character ka test ho.

Kahani: Jodhpur ke ek ghar ka aangan rangeen tiles se bana hai. Diwali ke liye parivaar ke paas ek square rangoli stencil hai. Stencil ke kuch cells ek rang batate hain, aur kuch khule (`?`) hain, jahan koi bhi rang chalega. Wo jaanna chahte hain ki kitni jagah stencil pehle se tiles se milta hai, taaki rangoli farsh ke saath chale. Kahani ke bina: letter grid ki un `k` by `k` windows ko gino jo wildcards wale pattern se milti hain.

**Statement se checklist.** Rules, numbered:

1. Stencil ka top-left kona kisi tile `(top, left)` par rakha jaata hai, 0 se ginkar.
2. Use ghumaaya ya palta nahi jaata, aur wo **poora** farsh par hona chahiye: `top + k ≤ n` aur `left + k ≤ m`.
3. Stencil cell `(i, j)` farsh ki tile `(top + i, left + j)` par padta hai.
4. Stencil cell `?` kisi bhi tile par fit hota hai.
5. Stencil ka letter sirf usi letter par fit hota hai.
6. Placement tab fit hai jab stencil ka **har** cell fit ho. Fit hone wali placements gino.

Rule 2 loop ki seemaayein tay karta hai. Rule 4 wildcard hai. Rule 6 "har" kehta hai, to placement ko reject karne ke liye 1 bura cell kaafi hai, aur placement tabhi maani jaati hai jab saare cells jaanch liye jaayen.

**State.** Yahan samay ke saath kuch nahi badalta: farsh aur stencil ek baar padhe jaate hain aur kabhi badle nahi jaate. Sirf badalne wali values hain jaanchi ja rahi placement, `(top, left)`, aur ginti.

> **Note:** Loop likhne se pehle rule 2 ko numbers me badlo. `top` 0 se `n − k` tak jaata hai, **dono shaamil**, to `n − k + 1` values hain. Sabse chhote case par jaancho: agar `k = n`, to theek 1 value honi chahiye, `top = 0`.

Hal ka dhaancha:

```
read the floor and the stencil -> for every placement: does it fit? -> print the count
```

## Hal tak pahuncho

**Example 1:** upar wala sample, stencil `r?` / `?r` ke saath.

**Kyun ye example?** Isme wildcards hain, to ye rule 4 jaanchta hai, aur iski fit hone wali placements positions ki aakhri row aur aakhri column ko chhooti hain. Chalo placements ki rows ke hisaab se ginte hain. Top edge row 1 par (`top = 0`) ho to left edge columns 1, 2, 3 ya 4 par ho sakta hai. Columns 1 aur 3 fit hote hain: top-left tile `r` hai aur tirchhe neeche wali tile `r` hai. Top edge rows 2, 3, 4 aur 5 par ho to ginti 2, 2, 1 aur 1 hai. Kul 2 + 2 + 2 + 1 + 1 = 8.

**Example 2:** 3 by 5 farsh aur 3 by 3 stencil.

```
bcabc        a?c
cabca        ?c?
abcab        c?b
```

**Kyun ye example?** Yahan `k = n`, to placements ki sirf 1 row hai, `top = 0`, aur `left` ki 3 values: 0, 1, 2. Left 0 turant fail hota hai (`b` `a` nahi hai), left 1 turant fail hota hai (`c` `a` nahi hai). Left 2 bilkul aakhri placement hai, aur wo fit hoti hai. Jawab 1 hai. Jo loop 1 step pehle ruk jaaye use kuch nahi milta.

**Example 3:** `a`s ka 3 by 4 farsh, aur stencil `??` / `??`.

**Kyun ye example?** Sirf wildcards. Har placement fit hoti hai, to jawab bas placements ki ginti hai: (3 − 2 + 1) · (4 − 2 + 1) = 2 · 3 = 6. Ye sirf loop ki seemaayein jaanchta hai, aur kuch nahi.

### Brute force

Sabse shabdash padhai: har placement ke liye stencil ke neeche ki tiles ka `k` by `k` block kaat lo, phir 2 blocks ko cell dar cell milao.

```
count = 0
for top = 0 .. n-k:
    for left = 0 .. m-k:
        block = the k x k tiles starting at (top, left)
        if every cell: pattern is '?' or pattern == block:
            count = count + 1
```

Ye sahi hai, aur apne pehle idea ko haath se jaanchne ka yahi tareeka hona chahiye. Par ye har placement ke liye `k · k` tiles copy karta hai, tab bhi jab pehla hi cell fail ho jaaye. Sabse bade farsh par ye lagbhag 5·10^8 copy ki gayi tiles hain, comparisons ke alaawa. C++ me ye dheema hai par shaayad paas ho jaaye; Python me bahut zyaada dheema.

### Optimal

Brute force sahi checks bekaar tareeke se karta hai. Hum wahi loops rakhte hain, aur sirf check badalte hain:

- Kuch copy mat karo. `(top + i, left + j)` ki tile seedhe padho.
- Pehle mismatch par ruko. 1 bura cell placement ko reject karta hai (rule 6).
- `?` cells chhod do, kyunki wo kabhi reject nahi kar sakte (rule 4). Aur bhi achcha, saare loops se pehle stencil ke letter wale cells ek baar list kar lo, aur sirf unhe jaancho.

Helper ke roop me, chapter ke style me:

```
cells = list of (i, j, letter) for every stencil cell that is not '?'

fits(top, left):
    for (i, j, letter) in cells:
        if floor[top + i][left + j] != letter: return false
    return true

count = number of (top, left) with top in 0..n-k, left in 0..m-k and fits(top, left)
```

**Ye sahi kyun hai?** Placement tab fit hai jab har stencil cell fit ho. `?` cells hamesha fit hote hain, to placement theek tab fit hai jab har letter cell mile, aur `fits` yahi jaanchta hai. Pehle mismatch par `false` lautaana surakshit hai kyunki 1 mismatch kaafi hai. Loop ke baad hi `true` lautaana zaroori hissa hai: `true` matlab "koi cell fail nahi hua", aur ye hume sirf aakhir me pata chalta hai.

**Kya ye kaafi tez hai?** Worst case me kuch bhi jaldi fail nahi hota: 1 rang ka farsh aur usi letter se bhara stencil. Tab har placement apne saare letter cells jaanchti hai: 451 · 451 · 2500, lagbhag 5·10^8 character comparisons. Har ek ek single load aur compare hai, aur C++ aur Java ek second me aise kai sau million karte hain. Hamara C++ reference us test par lagbhag 0.3 seconds leta hai. Zyaadatar doosre tests me placement 1 ya 2 cells ke baad reject ho jaati hai, to asli kaam bahut kam hai. Isiliye statement `O(n · m · k²)` allow kar saka: kuch chaalaak dhoondhne se pehle limits se operations gino.

Example 1 par jaancho: letter cells `(0, 0, r)` aur `(1, 1, r)` hain. `top = 3`, `left = 1` ke liye: tile `(3, 1)` `r` hai, tile `(4, 2)` `b` hai, to `fits` doosre cell par `false` lautaata hai. `top = 3`, `left = 3` ke liye: tiles `(3, 3)` aur `(4, 4)` dono `r` hain, to wo `true` lautaata hai.

`top = 0` ki poori ginti, isi tarah: `left = 0` `(0, 0)` = `r` aur `(1, 1)` = `r` jaanchta hai, fit. `left = 1` `(0, 1)` = `g` jaanchta hai, 1 cell ke baad reject. `left = 2` `(0, 2)` = `r` aur `(1, 3)` = `r` jaanchta hai, fit. `left = 3` `(0, 3)` = `g` jaanchta hai, reject. To top edge row 1 par hone se 2 placements fit hoti hain. Yahan koi check 2 se zyaada cells nahi dekhta, kyunki stencil me sirf 2 letters hain; uske 2 `?` cells kabhi dekhe hi nahi jaate, aur 4 me se 2 placements ek akele cell ke baad reject ho gayi. Is sawaal ka zyaadatar kaam reject karna hai, aur reject karna sasta hai.

**Kitni placements hain?** `(n − k + 1) · (m − k + 1)`. `n = m = 500` ke liye ye `k = 1` par 250000 hai aur `k = 50` par 451 · 451 = 203401. Har placement ka kaam `k²` ke saath badhta hai, to sabse dheeme tests me sabse bada `k`, lagbhag har jagah milta farsh, aur kam `?` wala stencil hota hai. Humne theek aisa ek test hidden set me daala hai, taaki 5 ya 10 guna dheema solution kismat se paas na ho.

> **Note:** "Pehle mismatch par ruko" aur "sirf aakhir me maano" 1 rule ke 2 hisse hain. Loop ke andar `return true`, ya beech me waapas `true` set hone wala flag, doosra hissa tod deta hai.

**Galat mod 1: wildcard bhoolna.** Seedha comparison `if (pattern[i][j] != floor[...])` `?` ko aam character maanta hai. **Lekin ye galat jawab deta hai!** Farsh me sirf letters hain, to `?` kabhi kisi tile ke barabar nahi hota, aur `?` wala koi bhi stencil kabhi fit nahi hota. Example 1 par ye 8 ki jagah 0 print karta hai.

**Galat mod 2: bhoolne wala flag.** 2 nested loops ke saath "pehle mismatch par ruko" likhne ka aam tareeka ek flag `ok` aur ek `break` hai. Bug ye hai ki `ok = true` **har stencil row** ki shuruaat me set ho:

```
for i = 0 .. k-1:
    ok = true
    for j = 0 .. k-1:
        if mismatch: ok = false; break
```

`break` sirf andar ka loop chhodta hai, agli row `ok` ko waapas `true` kar deti hai, aur aakhir me sirf aakhri stencil row faisla karti hai. Example 1 par, jis placement ka top edge row 5 aur left edge column 3 par hai, uske stencil ke top-left `r` ke neeche `b` hai, par uska bottom-right cell fit hota hai, to wo gin li jaati hai: program 9 print karta hai. `ok = true` har placement par ek baar set karo, aur `false` hote hi dono loops roko, ya `return false` wala helper use karo, jo ek saath har loop chhod deta hai.

**Galat mod 3: placements ki aakhri row aur column.** `top <= n - k` (ya `top + k <= n`) ki jagah `for (top = 0; top < n - k; top++)` likhna. Ye wo placements chhod deta hai jinka stencil neeche ke kinare ko chhoota hai, aur daayen kinare ke liye bhi yahi. Example 2 par, jahan `k = n`, ye ek bhi placement nahi jaanchta aur 0 print karta hai. Example 1 par ye 5 print karta hai.

**Ek aur sahi tareeka.** Python time me 5·10^8 comparisons nahi kar sakta, to hamara Python reference placements ki poori row ek saath jaanchta hai. Har farsh row aur har letter ke liye wo ek bada integer banata hai jiska bit `c` tab set hai jab tile `c` par wo letter ho. Us number ko `j` se shift karke 1 stencil row ke letter cells par AND se jodne se, 1 number me, har wo column milta hai jahan wo stencil row fit hoti hai. Aise `k` numbers ka AND 1 `top` ke liye har wo `left` deta hai jahan poora stencil fit hota hai. Jawab set bits jodta hai. Ye wahi check hai, ek baar me 500 columns par.

**C++.** Farsh ko `vector<string>` me padho. Helper ko lambda likho, `auto fits = [&](int top, int left) { ... };`, taaki `return false` dono loops ek saath chhod de. Loop condition me `top + k <= n` roop use karo: ye theek rule 2 jaisa padhta hai. Ginti zyaada se zyaada 250000 hai, to `int` kaafi hai, par `long long` ki koi keemat nahi.

**JavaScript.** Har row ko character codes ke `Uint8Array` me rakho aur numbers milao; `?` ka code 63 hai. Typed arrays par saade loops speed me Java ke kareeb hain.

**Java.** Farsh `static char[][] g` me rakho aur `static boolean fits(int top, int left)` likho. Rows `BufferedReader.readLine().trim()` se padho. Ho sake to sabse garam loop me `String.charAt` se bacho: `char[][]` thoda tez hai aur utna hi saaf.

**Corner cases.**

- `k = 1`: stencil 1 cell hai. `?` ke saath har tile fit hoti hai, to jawab `n · m` hai.
- `k = n` ya `k = m`: placements ki sirf 1 row ya 1 column.
- Sirf `?` ka stencil: jawab `(n − k + 1) · (m − k + 1)` hai.
- Stencil ka letter jo farsh par kahin nahi: jawab 0 hai.
- Fit hone wali akeli placement aakhri wali hai (bottom-right).

## Code likho

Type karne se pehle checklist se milao:

- Kya loops `top` ko 0 se `n − k` tak aur `left` ko 0 se `m − k` tak chalaate hain, dono shaamil?
- Kya `?` sab par fit hota hai?
- Kya check pehle mismatch par reject karta hai, aur saare cells ke baad hi maanta hai?
- Kya row aur column sahi tarah use hue: stencil cell `(i, j)` farsh tile `(top + i, left + j)` par?

[[code-tabs]]

C, C++, Java aur JavaScript versions stencil ke letter cells ek baar list karte hain, phir har placement try karte hain aur wo ginte hain jahan saare listed cells milte hain. Python version wahi jawab har stencil row aur farsh row ke 1 bit mask se banata hai, aur placements ki har top row ke liye set bits ginta hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:tiles-dry-run]]

Placements ki har top row ke liye program ginta hai ki kitni left positions fit hoti hain: top edge row 1 par ho to 2, phir 2, 2, 1 aur 1. Chalti hui ginti 8 par khatam hoti hai, aur wahi print hoti hai.

Corner cases haath se:

- `1 1 1`, farsh `a`, stencil `a`: 1 placement, fit: 1.
- `1 1 1`, farsh `a`, stencil `?`: 1.
- 3 by 3 farsh, `?` ka 3 by 3 stencil: theek 1 placement: 1.
- 2 by 2 farsh `ab` / `cd`, stencil `?`: 4.

Phir copy karne wale brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote farsh sirf 2 ya 3 rang use karte hain, aur zyaadatar stencils farsh se copy karke kuch `?` jode gaye hain, to fit hone wali placements aam hain. Hamara solution saare 300 par mila. Literal `?` version unme se 115 par alag nikla, aakhri row aur column chhodne wala version 224 par, aur flag version 80 par.

> **Note:** Random farsh par random stencils lagbhag kabhi fit nahi hote, aur tab har galat version bhi sahi wale ki tarah 0 print karta hai. Test stencils farsh ka ek tukda copy karke aur kuch `?` jodkar banao, taaki tests me ginne laayak fits hon.

**Time complexity:** worst case me O(`(n − k + 1) · (m − k + 1) · k²`), lagbhag 5·10^8 simple steps; jab mismatch jaldi aaye to bahut kam.

**Space complexity:** O(`n · m + k²`) farsh aur stencil ke liye.

Dilchasp baatein:

- **Optimise karne se pehle gino.** Limits `n · m · k²` allow karti hain; dhyaan se likha saada check hi irada kiya gaya hal hai.
- **Jaldi reject, der se accept.** Pehle bure cell par reject, aakhri ke baad hi accept.
- **Shaamil seemaayein.** `n − k + 1` positions, `n − k` nahi; `k = n` wala case ise 1 second me jaanchta hai.

Humne kaise test kiya:

- Copy karne wale brute force ne chhote farsh jaanche.
- `?` wale stencils literal comparison ko pakadte hain.
- Jin farsh par stencil ki aakhri row fit ho par pehli nahi, wo bhoolne wale flag ko pakadte hain.
- Sirf bottom-right kone par fits chhodi gayi aakhri row aur column ko pakadte hain.
- Bhare stencil ke saath 1 rang ka farsh sahi solution ka sabse dheema case hai.

Aam galtiyan:

- `?` ko letter ki tarah milaana.
- "Fits" flag ko row loop ke andar reset karna.
- `top ≤ n − k` ki jagah `top < n − k`.
- `i` aur `j`, ya `top` aur `left` ulat dena.
- Dheemi bhasha me har placement ke liye block copy karna.

Is chapter ke related problems: `cursor-editor-commands` (ek aur implementation jahan state ka ek dhyaan se rakha hissa, cursor, har kadam tay karta hai) aur `paint-robot-cells` (fixed rule se bhara ek aur grid).

Interview follow-ups:

- **Agar stencil ko chauthaai ghumaaya bhi ja sake to?** Rotation helper se stencil ke 4 rotations ek baar banao. Placement tab ginti hai jab wahan kam se kam 1 rotation fit ho. 4 counts ko seedha mat jodo: jo stencil ek turn ke baad waisa hi dikhe wo ek hi jagah ko dugna ginega. Rotations ko `fits` ke andar jaancho aur pehle fit hone wale par ruko.
- **Agar ginti nahi, positions chahiye to?** Har fit hone wali placement ke liye `(top + 1, left + 1)` print karo; 250000 tak placements ke saath output 1 string me banao.
- **Agar `k` bhi 500 tak ho to?** Tab `n · m · k²` lagbhag 10^10 tak pahunch sakta hai aur bahut dheema hai. Tumhe tez comparison chahiye, jaise farsh aur stencil ki har row ko hash karna, jo ek baad ka chapter hai.

**Revision card:** har placement try karo, `top` `0..n−k` me aur `left` `0..m−k` me (dono shaamil). Stencil ke letter cells ek baar list karo; placement tab fit hai jab wo sab milen; pehle mismatch par reject, sirf aakhir me accept. O(`n · m · k²`), lagbhag 5·10^8 simple steps. Jaal: `?` ko letter ki tarah milaana, har row par reset hone wala flag, `< n − k` loops.

**Pehle limits se kaam gino; jab saada check fit ho jaaye, use dhyaan se likho: exact seemaayein, jaldi reject, der se accept.**
