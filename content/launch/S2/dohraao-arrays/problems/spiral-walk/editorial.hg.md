## Samasya

**Hume ek `n × m` grid milta hai. Har value ek baar, clockwise spiral kram me print karni hai: top row ke saath, right column par neeche, bottom row par wapas, left column par upar, phir andar ki agli ring ke liye yahi.**

```text
Input           Output
3 4             1 2 3 4 8 12 11 10 9 5 6 7
1 2 3 4
5 6 7 8
9 10 11 12
```

Bahar ki ring `1 2 3 4` deti hai, phir `8 12`, phir `11 10 9`, phir `5`. Jo bachta hai wo beech ki row `6 7` hai, left se right chali hui.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me pattern shabdon me chhupa hota hai. "Rows aur columns" grid kehta hai; "top ke saath, right side par neeche, bottom par wapas" rows aur columns ke hisson par chaar loops kehta hai; "phir andar ki agli ring" kehta hai ki har side ke baad kuch chhota hona chahiye.

Chalo statement ko uske **key parts** me todte hain:

- Hume `n` **rows** aur `m` **columns** ka grid milta hai.
- Walk **top-left** cell, box `g[0][0]`, se shuru hota hai.
- Ek ring **chaar sides** hai: top row left se right, right column upar se neeche, bottom row right se left, left column neeche se upar.
- Ek ring ke baad walk **ek kadam andar** jaata hai aur dohraata hai.
- Har cell **theek ek baar** print hota hai. Ye zaroori hai: koi cell chhootna nahi chahiye, aur koi cell do baar print nahi hona chahiye.
- Output **ek line** hai jisme `n · m` values hain.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
vector<int> spiralOrder(const vector<vector<int>>& g, int n, int m) {
    // order = empty list
    // while some ring is left:
    //     walk its four sides, adding each value to order
    // return order
}

int main() {
    // read n, m and the grid
    // print spiralOrder(g, n, m) on one line
    return 0;
}
```

Abhi hume nahi pata ki "jo ring bachi hai" use kaise batayein. Par input, output aur ek ring ki chaar sides hume pata hain.

### Grid ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab poora grid ek row hai, aur walk sirf wahi row hai.
- Kya `m` 1 ho sakta hai? **Haan**. Tab walk ek column hai, upar se neeche.
- Kya grid ek cell ka ho sakta hai? **Haan**. Tab hum wo ek value print karte hain.
- Kya square hona zaroori hai? **Nahi**. `3 × 4`, `5 × 2` aur `1 × 200000` sab allowed hain.
- Kitna bada? **`n · m ≤ 2·10^5`**, kisi bhi shakal me.

> **Note:** Ye sawaal chhote lagte hain, par code inhi se tay hota hai. "Kya grid sirf ek row ho sakta hai?" wahi sawaal hai jise zyadatar spiral programs galat karte hain.

Kaunsa data structure? Input pehle se ek grid hai, isliye 2D array `g[r][c]` seedha chunaav hai: `g[r]` row `r` hai, aur ek column `g[0][c], g[1][c], ...` hai. Jawab ke liye hume koi chatur formula nahi pata, to hum values ko chalne ke kram me ek badhti list me ikattha karte hain, aur aakhir me list print karte hain.

### Values ke baare me sawaal

- Range? **0 se 99** cups. Hum unhe kabhi jodte nahi, isliye `int` kaafi hai.
- Kya values dohra sakti hain? **Haan**. Isliye hum dohraaye gaye cell ko uski value se nahi pakad sakte; code ko khud hi sahi hona hoga.

### Output ke baare me sawaal

- Ek line, `n · m` values, single spaces.
- Ek achha sanity check: walk ko **theek `n · m` values** deni chahiye. Ek zyada matlab koi cell do baar chala gaya; ek kam matlab koi cell chhoot gaya.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 2 3 4
5 6 7 8
9 10 11 12      ->  1 2 3 4 8 12 11 10 9 5 6 7
```

**Kyun ye example?** Ye square nahi hai, aur bahar ki ring ke baad ek akeli row `6 7` bachti hai. Beech me akeli row hi wo jagah hai jahan sabse zyada galtiyan hoti hain.

```text
5 1 8
0 9 2
4 7 3           ->  5 1 8 2 3 7 4 0 9
```

**Kyun ye example?** Ye `3 × 3` square hai, isliye aakhri ring ek akela cell hai, beech wala 9. Jo loop ek ring pehle ruk jaata hai wo ise kabhi print nahi karta.

```text
4 6 1 9         ->  4 6 1 9
```

**Kyun ye example?** Ek row ka grid. Top row hi poora walk hai. Agar code uske baad "bottom row" par wapas left chalta hai, to wo `1 6 4` dobara print karta hai.

```text
2
5
8
3               ->  2 5 8 3
```

**Kyun ye example?** Ek column ka grid, mirror wala case. Top cell aur right column ke baad chalne ke liye koi left column nahi bachta.

Kuch observations:

- Ring ki har side **ek row ya ek column ka hissa** hai, isliye har side ek index par ek seedha loop hai.
- Ring ko chaar numbers batate hain: ab tak na chali pehli aur aakhri row, aur ab tak na chala pehla aur aakhri column. Inhe `top`, `bottom`, `left` aur `right` kehte hain.
- Top row chalne ke baad wo row ho gayi, isliye `top` 1 neeche jaata hai. Right column ke baad `right` 1 left jaata hai. `bottom` aur `left` ke liye bhi yahi. **Seemayein andar aati hain, ek baar me ek side.**
- Walk tab khatam hai jab seemayein ek doosre ko paar kar lein: `top > bottom` ya `left > right`.

### Brute force

Chalo grid par waise chalte hain jaise Raju chalta hai: cell-dar-cell. Ek direction rakho (right, neeche, left, upar), aur ek `seen` grid jo har dekhe hue cell par nishaan lagata hai. Ek baar me ek kadam chalo. Jab agla cell grid ke bahar ho ya pehle dekha ja chuka ho, to right mudo aur nayi direction me kadam lo.

```python
dr = [0, 1, 0, -1]
dc = [1, 0, -1, 0]
r, c, d = 0, 0, 0
for _ in range(n * m):
    order.append(g[r][c])
    seen[r][c] = True
    nr, nc = r + dr[d], c + dc[d]
    if not (0 <= nr < n and 0 <= nc < m) or seen[nr][nc]:
        d = (d + 1) % 4
        nr, nc = r + dr[d], c + dc[d]
    r, c = nr, nc
```

Ye grid lessons ke `dr` aur `dc` arrays use karta hai, har read se pehle bounds check ke saath. Ye sahi hai, aur `O(n · m)` hai. Par ise `n · m` flags ka ek doosra grid chahiye, aur mudne ka niyam baareek tareeke se galat hona aasan hai (agar mudne ke baad agla cell bhi band ho to? Yahan kabhi nahi hota, par hume sochna pada). Usi walk ko batane ka ek saaf tareeka hai.

### Optimal

Chaar seemaon ko seedhe use karo. `top = 0`, `bottom = n - 1`, `left = 0`, `right = m - 1` se shuru karo. Jab tak `top <= bottom` aur `left <= right` hai, ek ring chalo:

1. Top row, `c` `left` se `right` tak. Phir `top += 1`.
2. Right column, `r` `top` se `bottom` tak. Phir `right -= 1`.
3. **Agar `top <= bottom`**, to bottom row, `c` `right` se neeche `left` tak. Phir `bottom -= 1`.
4. **Agar `left <= right`**, to left column, `r` `bottom` se upar `top` tak. Phir `left += 1`.

```python
top, bottom, left, right = 0, n - 1, 0, m - 1
while top <= bottom and left <= right:
    for c in range(left, right + 1):
        order.append(g[top][c])
    top += 1
    for r in range(top, bottom + 1):
        order.append(g[r][right])
    right -= 1
    if top <= bottom:
        for c in range(right, left - 1, -1):
            order.append(g[bottom][c])
        bottom -= 1
    if left <= right:
        for r in range(bottom, top - 1, -1):
            order.append(g[r][left])
        left += 1
```

Do `if` checks kyun? Kadam 1 aur 2 `top` aur `right` ko badal sakte hain. Jab ring ek **akeli row** ho, to kadam 1 use chal leta hai aur `top` `bottom` ke paar chala jaata hai: koi bottom row nahi bachti, aur "bottom row" chalna wahi row dobara, ulta, chalna hoga. Jab ring ek **akela column** ho, to kadam 2 use chal leta hai aur `right` `left` ke paar chala jaata hai: koi left column nahi bachta. Checks aakhri do sides se theek pehle poochte hain, "kya yahan abhi bhi ek row (ya ek column) hai?"

Kono par bhi dhyan do. Kadam 1 dono upar wale kone leta hai. Kadam 2 naye `top` se shuru hota hai, isliye top-right kona chhod deta hai, jo kadam 1 le chuka hai. Kadam 3 naye `right` se shuru hota hai, isliye bottom-right kona chhod deta hai. Kadam 4 naye `bottom` se shuru hota hai aur `top` par rukta hai, isliye dono left kone chhod deta hai. **Har side pichhli side ke khatam hone ke ek cell baad shuru hoti hai.**

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke. Shuru me `top = 0`, `bottom = 2`, `left = 0`, `right = 3`.

Ring 1:

- Top row 0, `c = 0 .. 3`: `1 2 3 4`. Ab `top = 1`.
- Right column 3, `r = 1 .. 2`: `8 12`. Ab `right = 2`.
- `top = 1 <= bottom = 2`, to bottom row 2, `c = 2 .. 0`: `11 10 9`. Ab `bottom = 1`.
- `left = 0 <= right = 2`, to left column 0, `r = 1 .. 1`: `5`. Ab `left = 1`.

Ring 2 (`top = 1`, `bottom = 1`, `left = 1`, `right = 2`, isliye loop chalta rehta hai):

- Top row 1, `c = 1 .. 2`: `6 7`. Ab `top = 2`.
- Right column 2, `r = 2 .. 1`: kuch nahi, range khaali hai. Ab `right = 1`.
- `top = 2 <= bottom = 1`? **Nahi**, isliye bottom row chhod di jaati hai.
- `left = 1 <= right = 1`, to left column 1, `r = 1` se neeche `2` tak: kuch nahi, range khaali hai. Ab `left = 2`.

Ab `top = 2 > bottom = 1`, isliye loop khatam. Kram `1 2 3 4 8 12 11 10 9 5 6 7` hai: 12 cells ke liye 12 values, expected output.

Chalo ek row wala grid `4 6 1 9` bhi chalate hain, jahan `top = 0`, `bottom = 0`, `left = 0`, `right = 3`:

- Top row 0: `4 6 1 9`. Ab `top = 1`.
- Right column 3, `r = 1 .. 0`: kuch nahi. Ab `right = 2`.
- `top = 1 <= bottom = 0`? Nahi. Chhodo.
- `left = 0 <= right = 2`, to left column, `r = 0` se neeche `1` tak: kuch nahi. Ab `left = 1`.

Loop theek 4 values ke saath khatam hota hai.

Aur ek column wala grid `2 5 8 3`, jahan `top = 0`, `bottom = 3`, `left = 0`, `right = 0`:

- Top row 0, `c = 0 .. 0`: `2`. Ab `top = 1`.
- Right column 0, `r = 1 .. 3`: `5 8 3`. Ab `right = -1`.
- `top = 1 <= bottom = 3`, to bottom row 3, `c = -1` se neeche `0` tak: kuch nahi, range khaali hai. Ab `bottom = 2`.
- `left = 0 <= right = -1`? Nahi. Left column chhodo.

Loop khatam hota hai, kyunki `left > right`, theek 4 values ke saath. Yahan pehla check paas hua par usne koi nuksaan nahi kiya, aur doosre check ne hume bachaya: uske bina left column `8 5` dobara print kar deta.

Chalo jo mila uska recap karte hain:

1. Ek ring chaar sides hai, aur har side ek index par ek loop hai.
2. Chaar seemayein bache hue hisse ko batati hain, aur har side ek seema band karti hai.
3. Aakhri do sides ko check chahiye, kyunki pehli do sides aakhri row ya column khatam kar sakti hain.
4. Kul `n · m` values honi chahiye, jo ek jaldi self-test ban jaata hai.

Ab galat mod, kyunki har ek kuch sikhata hai.

**Galat mod 1: aakhri do sides se pehle koi check nahi.** Chaar loops itne niyamit dikhte hain ki hum unhe bina `if` ke likh dete hain. Pehle sample par ring 2 tab bottom row `bottom = 1` ko `c = 1` se neeche `c = 1` tak chalta hai aur 6 dobara print karta hai: `... 5 6 7 6`, 12 cells ke liye 13 values. Ek row wale grid par ye `4 6 1 9 1 6 4` print karta hai. Bug sirf tab dikhta hai jab aakhri ring ek akeli row ya column ho, isiliye square examples ke saath ise chook jaana itna aasan hai. **Seekh: jab koi side ek seema hilaye, to jaancho ki agli side abhi bhi hai.**

**Galat mod 2: `while top < bottom and left < right`.** Ye saaf dikhta hai, par jab aakhri ring ek row, ek column ya ek cell ho to ye ek ring pehle ruk jaata hai. `3 × 3` example par beech wala 9 kabhi print nahi hota; pehle sample par `6 7` kho jaata hai. **Seekh: `top == bottom` wali ring bhi ek asli row hai.**

**Galat mod 3: sirf bahar ki ring chalna.** `while` loop ke bina code grid ka kinara print karke ruk jaata hai. Upar ka har example jisme do se zyada rows aur do se zyada columns hain ise pakad leta hai.

Is problem ke liye ek achhi aadat: code likhne ke baad, jo values wo print karta hai unhe gino aur `n · m` se milao.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya seemayein `0`, `n - 1`, `0`, `m - 1` se shuru hoti hain? Haan.
- Kya loop ki shart `top <= bottom && left <= right` hai, `<=` ke saath? Haan.
- Kya har side chalne ke turant baad apni seema hilati hai? Haan: `top++`, `right--`, `bottom--`, `left++`.
- Kya bottom row aur left column `top <= bottom` aur `left <= right` se surakshit hain? Haan.
- Kya ulte loops neeche ginte hain: `c` `right` se `left` tak, `r` `bottom` se `top` tak? Haan.
- Kya output me theek `n · m` values hain? Haan; Java me hum result array ko bhi theek utna hi lamba banate hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har side ke baad ek seema andar aati hai aur kram badhta hai.

[[visual:spiral-walk-dry-run]]

### Time complexity kya hai?

Har cell kram me theek ek baar judta hai, aur `while` loop ka har pass kam se kam ek cell jodta hai. Isliye Time complexity `O(n · m)` hai, input ke size jitni.

### Space complexity kya hai?

Grid ke liye `O(n · m)` aur print hone wale kram ke liye `O(n · m)`. Walk ko khud sirf chaar seemayein chahiye. Brute force ko `seen` ke liye aur `n · m` flags chahiye the.

### Dilchasp observations

- Chaar seemayein reverse ke do pointers wala hi idea hain, ab chaar siron ke saath jo andar aate hain.
- Rings ki ginti `ceil(min(n, m) / 2)` hai. `3 × 4` grid me 2 rings hain; `1 × 200000` grid me sirf 1.
- Do `if` checks sirf **aakhri** ring par hi false hote hain. Usse pehle ki har ring chaaron sides wala poora rectangle hai.
- Brute force aur optimal ek hi kram dete hain. Brute force cell-dar-cell poochta hai "agla kadam kahan rakh sakta hoon?"; optimal side-dar-side poochta hai "kaunsi rows aur columns bachi hain?"

> **Note:** Agar ye problem pehli baar galat hua, to ye kaam ki baat hai. Wo exact grid likh lo jisne tumhara code toda, jaise `1 × 4` ya `3 × 3`, aur baad me likhe har grid problem ko us par test karo. Jis galti ko ek baar naam de diya, use agli baar pakadna kaafi aasan hota hai.

### Aam galtiyan

- Bottom row ya left column se pehle `if` bhool jaana, jisse beech ki row ya column do baar chalta hai.
- `while` me `<=` ki jagah `<`, jisse beech ki row, column ya cell kho jaata hai.
- Sirf bahar ki ring chalna.
- Side ko us kone se shuru karna jo pichhli side le chuki hai, jisse har kona do baar print hota hai.
- Jo grid square nahi hai us par `g[r][c]` aur `g[c][r]` me gadbad, jo grid ke bahar padhta hai.

### Hamare tests kin edge cases ko jaanchte hain

Ek cell, ek row aur ek column (2 se `2·10^5` cells), do rows, do columns, odd aur even side wale squares, odd rows wale grid (beech ki row bachti hai) aur odd columns wale grid (beech ka column bachta hai), `447 × 447` grid, `3 × 66666` jaise bahut lambe patle grid, aur values 0 aur 99.

### Interview follow-ups

- "Counter-clockwise chalo." Pehle left column, phir bottom row, phir right column, phir top row, wahi seemaon aur checks ke saath.
- "Ek `n × n` grid ko spiral kram me `1, 2, 3, ...` se bharo." Wahi walk, par har cell ko padhne ki jagah usme `next++` likho.
- "Walk ki sirf `k`-vi value print karo." Poori sides ko cell-dar-cell chalne ki jagah unki lambai se chhod do.
- "Spiral ko beech se bahar ki taraf chalo." Aam kram ikattha karo aur use ulta print karo: andar jaane wale walk ka aakhri cell bahar aane wale walk ka pehla cell hai.

**Reflection naye idea ko purane se jodta hai: spiral grid lessons ke chaar row aur column walk hi hain, siron ko andar laane ki do-pointer wali aadat ke saath, aur ek extra check jab bhi koi side shayad ab na ho.**
