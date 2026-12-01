## Samasya

**`n` by `m` paidaavar ka grid diya hai, har ring ka total print karo: ring 1 bahari kinaara hai, ring 2 andar bache hisse ka kinaara hai, aur aise hi. Har cell theek ek baar gino.**

```
Input:
4 5
3 1 4 1 5
9 2 6 5 3
5 8 9 7 9
3 2 3 8 4

Output:
60
37
```

Ring 1 kinaare ke 14 ped hain: upar `3 1 4 1 5`, right side par neeche `3 9 4`, neeche `3 2 3 8`, aur left side par upar `9 5`. Milkar `14 + 16 + 16 + 14 = 60`. Ring 2 andar ka 2 by 3 block hai, `2 6 5` aur `8 9 7`, jiska total 37 hai.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki ring kaisi dikhti hai, kitni hain, aur kaunsa cell kis ring me hai.

Input `n`, `m`, phir `m` numbers ki `n` lines hai. Output har ring ka 1 number hai, pehle ring 1.

**Ring kya hai?** Ring 1 pehli row, aakhri row, pehle column ya aakhri column ka har cell hai. Use hatao, to `n - 2` rows aur `m - 2` columns ka chhota rectangle bachta hai. Uska kinaara ring 2 hai. Tab tak chalte raho jab tak kuch na bache.

**Kitni rings?** Har ring 2 rows aur 2 columns hataati hai. Hum tab rukte hain jab rows ya columns khatam ho jaayein. To ginti chhoti side par nirbhar hai: **`(min(n, m) + 1) / 2`** integer division ke saath. Check karo:

- `4 by 5`: `min = 4`, `(4 + 1) / 2 = 2` rings. Sample se match.
- `3 by 5`: `min = 3`, 2 rings, aur doosri 3 ki akeli row hai.
- `1 by 1`: 1 ring, 1 cell.
- `6 by 6`: 3 rings, aakhri 2 by 2 block hai.

**Cell `(i, j)` kis ring me hai?** Sabse paas ke kinaare se uski doori ye tay karti hai. 0-based indices me dooriyan `i` (upar tak), `j` (baayein tak), `n - 1 - i` (neeche tak) aur `m - 1 - j` (daayein tak) hain. Cell ring **`min(i, j, n - 1 - i, m - 1 - j) + 1`** me hai.

Hal ka dhaancha, hal jaanne se pehle:

```
top = 0, bottom = n - 1, left = 0, right = m - 1
while the rectangle is not empty: add its border once -> print -> shrink all 4 sides by 1
```

> **Note:** Jab grid rings me kaata jaata hai, to aakhri ring khaas hoti hai. Agar chhoti side odd hai, to aakhri ring ek akeli row ya akela column hai, jiska na koi "andar" hai na koi "doosri side". Rings ka code is case par zaroor check karna chahiye.

### Input ke baare me sawaal

- Grid kitna bada hai? **Zyada se zyada 2 · 10^5 cells,** har side 1000 tak.
- Ek paidaavar kitni badi? **0 se 10^9 tak.**
- Ring ka total kitna bada ho sakta hai? **1000 by 200 grid ki ring 1 me `2 · 1000 + 2 · 200 - 4 = 2396` cells hain.** Har ek `10^9` par, lagbhag `2.4 · 10^12`, aur kisi ring me isse zyada cells nahi ho sakte. Iske liye 64-bit type chahiye. `10^9` ke 3 cells bhi lagbhag `2.1 · 10^9` ki `int` seema paar kar dete hain.
- Kya grid ek akeli row ya column ho sakta hai? **Haan.** Tab theek 1 ring hai, poori line.

### Output ke baare me sawaal

- Kitni lines? **Theek `(min(n, m) + 1) / 2`.** 0s ki ring bhi `0` print karti hai.
- Kya jawab unique hai? **Haan.** Har cell theek 1 ring me hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar wala 4 by 5 grid → `60`, `37`.

**Kyun ye example?** Isme 4-4 sides wali 2 poori rings hain, to hum chaaron corner cases ko kaam karte dekhte hain. Andar ki ring 2 by 3 hai: uski top, bottom aur right side hai, par left par corners ke beech koi cell nahi.

**Example 2:** `1 1 1 1 1 / 1 7 8 9 1 / 1 1 1 1 1` → `12`, `24`.

**Kyun ye example?** Ring 2 ek akeli row hai, `7 8 9`. Uski top aur bottom ek hi row hai. Jo loop bina dhyaan ke "top row" aur phir "bottom row" jodta hai wo 24 do baar jodta hai aur 39 print karta hai.

**Example 3:** 5 by 3 grid jiske kinaare par 2s aur beech me `5 6 7` → `24`, `18`.

**Kyun ye example?** Ab ring 2 ek akela **column** hai. Uska left aur right ek hi column hai. Do baar ginne ka ye doosra raasta hai.

Chalo Example 1 ki ring 1 ko index 0 se haath se chalaate hain. Seemaayein `top = 0`, `bottom = 3`, `left = 0`, `right = 4` hain.

- Top row, row 0, columns 0 se 4: `3 + 1 + 4 + 1 + 5 = 14`.
- Right column, column 4, rows 1 se 3 (row 0 ho chuki): `3 + 9 + 4 = 16`. Total 30.
- Bottom row, row 3, columns 3 se neeche 0 tak (column 4 ho chuka): `8 + 3 + 2 + 3 = 16`. Total 46.
- Left column, column 0, rows 2 se upar 1 tak (rows 3 aur 0 ho chuki): `5 + 9 = 14`. Total 60.

Ab sikodo: `top = 1`, `bottom = 2`, `left = 1`, `right = 3`.

- Top row, row 1, columns 1 se 3: `2 + 6 + 5 = 13`.
- Right column, column 3, row 2: `7`. Total 20.
- Bottom row, row 2, columns 2 se neeche 1 tak: `9 + 8 = 17`. Total 37.
- Left column, column 1, rows 1 se upar 2 tak, dono chhodkar: koi nahi. Total 37.

Phir sikodo: `top = 2 > bottom = 1`. Loop khatam. Humne 60 aur 37 print kiye. Check: saare 20 cells ka jod 97 hai, aur `60 + 37 = 97`. Na kuch khoya, na kuch dugna hua.

Observations:

- **Har side wahan se shuru hoti hai jahan pichhli khatam hui, plus 1.** Top row dono upar ke corners leti hai; right column 1 row neeche shuru hota hai; bottom row 1 column baayein shuru hoti hai; left column apne dono corners chhodta hai.
- **4 numbers abhi ki ring batate hain:** `top`, `bottom`, `left`, `right`. Har ring saari 4 ko 1 andar khiskaati hai.
- **Aakhri ring patli ho sakti hai.** Agar `top == bottom`, to wo 1 row hai; agar `left == right`, to 1 column; agar dono, to 1 cell.
- **Saare ring totals ka jod grid ke jod ke barabar hai.** Ye muft ka self-check hai.

### Brute force

Bina kisi seema ke bhi ek tareeka hai: har cell ke liye ring ka formula use karo.

```
rings = (min(n, m) + 1) / 2
total = [0] * rings
for each cell (i, j):
    k = min(i, j, n - 1 - i, m - 1 - j)
    total[k] += a[i][j]
print total, 1 per line
```

Ye saaf sahi hai: har cell theek 1 ring me jaata hai, jo sabse paas ke kinaare ki doori se milti hai. Ye har cell ek baar padhta hai, to O(n · m) hai, pehle se tez. Yahi hamara `brute.py` hai. Phir bhi 4-seema wali chaal seekhne layak hai, kyunki yahi chaal is chapter me spiral printing, ring rotation aur kai matrix problems chalaati hai, jahan har cell ka formula kaafi nahi: wahan ring ke cells **kram se** chahiye.

> **Note:** Har cell ka formula seema wali chaal ka badhiya checker hai. Agar chhote random grid par tumhari chaal aur formula alag hain, to chaal me corner ya beech ka bug hai.

### Optimal

4-seema wali chaal har ring ko side by side jodti hai, usi kram me jisme spiral unhe dekhta hai:

```
top = 0, bottom = n - 1, left = 0, right = m - 1
while top <= bottom and left <= right:
    s = 0
    add a[top][left..right]                         // top row, both corners
    add a[top + 1..bottom][right]                   // right column, below the top corner
    if top < bottom: add a[bottom][right - 1..left] // bottom row, without the right corner
    if left < right: add a[bottom - 1..top + 1][left] // left column, without both corners
    print s
    top++, bottom--, left++, right--
```

2 `if` checks kyun? Example 2 ki ring 2 dekho: `top = bottom = 1`, `left = 1`, `right = 3`. Top row `7 8 9` jodti hai. Right column rows 2 se 1 jodta hai: kuch nahi. Check ke bina bottom row row 1 ko phir jodti, columns 2 se neeche 1 tak, yaani `8 + 7`, aur total 39 hota. `top < bottom` false hai, to hum use chhod dete hain. Left column ka loop row `bottom - 1 = 0` se shuru hota hai aur sirf tab chalta hai jab wo `top = 1` se upar ho: koi row nahi, to check `left < right` true hai par yahan nuksaan nahi karta. Total 24 hai.

Example 3 iska aaina hai: ring 2 me `left = right = 1`, `top = 1`, `bottom = 3`. Top row 5 jodti hai. Right column rows 2 se 3 jodta hai: `6 + 7`. Kya bottom row chhoot jaati hai? Nahi: `top < bottom` true hai, to wo column `right - 1 = 0` se neeche `left = 1` tak chalti hai: khaali range, kuch nahi juda. Left column rows 2 se neeche 2 tak jodta, yaani phir se 6, par `left < right` false hai, to wo chhoot jaata hai. Total 18.

To akeli row ke liye sirf bottom-row check maayne rakhta hai, aur akele column ke liye sirf left-column check. Checks ki koi keemat nahi aur har ring ka dhaancha surakshit ho jaata hai.

**Loop ki shart `<=` kyun?** Ring tab tak maujood hai jab tak usme kam se kam 1 row aur 1 column ho: `top <= bottom` aur `left <= right`. `<` ke saath akeli beech wali row ya column (`top == bottom` ya `left == right`) kabhi visit nahi hoti, aur uska total output se gayab rehta.

Ab lalchaane wale galat raaste.

Pehla hai **4 poori lines jodna**: poori top row, poori bottom row, poora left column, poora right column. Zyaadatar log pehli tasveer yahi banaate hain: "ring ki 4 sides hain". Example 1 par ye `14 + 16 + ...` ko 4 corners me se har ek ko do baar jodta hai: `3`, `5`, `3` aur `4` phir gine jaate hain, aur ring 1 60 ki jagah 75 aati hai. **Lekin ye galat jawab hai!** Seekh: jab 2 lines milti hain, tay karo ki milne wala cell kis line ka hai, aur doosri ko 1 kadam baad shuru hone do.

Doosra galat raasta hai **`if` checks hata dena**. Code Example 1 par sahi hai, jahan har ring me 2 rows aur 2 columns hain, aur ye har us grid par paas hota hai jiski chhoti side even hai. Phir 3 by 5 grid beech wali row ke liye 39 print karta hai. Bug tab tak chhupa rehta hai jab tak grid ki chhoti side odd na ho.

Teesra galat raasta hai **total ko `int` me rakhna**. `10^9` ke 3 by 3 grid par ring 1 `8 · 10^9` hai, jo `int` nahi rakh sakta. Java use chupchaap galat number me ghuma deta hai, aur C++ undefined behaviour deta hai. `long long` / `long` total ise theek karta hai; cells khud `int` me aa jaate hain, par jod nahi.

Chautha galat raasta hai loop ki shart `while (top < bottom && left < right)`. Ye andar ke checks jaisi symmetric lagti hai, par patli beech wali ring poori chhod deti hai: Example 2 sirf `12` print karta hai.

> **Note:** Kisi bhi 4-seema wali chaal par bharosa karne se pehle 4 dhaanche test karo: even square, odd square (beech me 1 cell), odd rows wala chauda grid (beech ki row), aur odd columns wala lamba grid (beech ka column).

**C++: 4 seemaayein, `long long` total.**

```cpp
int top = 0, bottom = n - 1, left = 0, right = m - 1;
while (top <= bottom && left <= right) {
    long long s = 0;
    for (int j = left; j <= right; j++) s += a[top][j];
    for (int i = top + 1; i <= bottom; i++) s += a[i][right];
    if (top < bottom) {
        for (int j = right - 1; j >= left; j--) s += a[bottom][j];
    }
    if (left < right) {
        for (int i = bottom - 1; i > top; i--) s += a[i][left];
    }
    out += to_string(s) + "\n";
    top++, bottom--, left++, right--;
}
```

Loops ring ko clockwise chalte hain: top par daayein, right par neeche, bottom par baayein, left par upar. Jod ke liye kram maayne nahi rakhta, par clockwise likhne se ye wahi loop ban jaata hai jo spiral order ke liye use hota hai, aur corner ke niyam yaad rakhna aasaan rehta hai: har side pichhli ke khatam hone ke 1 kadam baad shuru hoti hai.

**Java: wahi chaal `long` total ke saath.**

```java
int top = 0, bottom = n - 1, left = 0, right = m - 1;
while (top <= bottom && left <= right) {
    long s = 0;
    for (int j = left; j <= right; j++) s += a[top][j];
    for (int i = top + 1; i <= bottom; i++) s += a[i][right];
    if (top < bottom) {
        for (int j = right - 1; j >= left; j--) s += a[bottom][j];
    }
    if (left < right) {
        for (int i = bottom - 1; i > top; i--) s += a[i][left];
    }
    out.append(s).append('\n');
    top++; bottom--; left++; right--;
}
```

Grid `long[][]` hai, to har jod pehle se 64-bit hai. `int[][]` grid aur `long s` ke saath bhi ye sahi hai, kyunki `s += a[i][j]` har cell ko jodne se pehle bada kar deta hai.

## Code likho

Agar 4 sides aur 2 checks saaf hain, to code chhota hai. Pehle sanity checks:

- Kya loop `while (top <= bottom && left <= right)` hai, `<=` ke saath?
- Kya top row dono corners leti hai, aur kya har agli side pichhli ke 1 kadam baad shuru hoti hai?
- Kya bottom row `top < bottom` se aur left column `left < right` se surakshit hai?
- Kya total 64-bit hai?
- Kya har ring ke baad saari 4 seemaayein khisakti hain?
- Kya print hui lines ki ginti `(min(n, m) + 1) / 2` hai?

[[code-tabs]]

Saare 5 programs 4 seemaaon se rings par chalte hain. C aur JavaScript grid ko 1 flat array me rakhte hain. Python reference pehle `zip(*a)` se ek baar columns banata hai, taaki ring ki har side 1 slice aur 1 `sum` ho: top row ke liye `sum(a[top][left:right + 1])`, right column ke liye `sum(cols[right][top + 1:bottom + 1])`, aur aise hi. Python integers kabhi overflow nahi hote, aur JavaScript numbers `2^53` tak exact hain, `2.4 · 10^12` se bahut upar.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise total side by side badhta hai.

[[visual:rings-dry-run]]

Ring 1 14, 30, 46, 60 jaati hai. Ring 2 13, 20, 37 jaati hai, aur uski left side kuch nahi jodti, kyunki uske 2 left corners ke beech koi ped nahi. Phir seemaayein ek doosre ko paar karti hain, aur loop rukta hai.

**Time complexity:** O(n · m). Har cell theek ek baar juda jaata hai, us ring me jiska wo hai, aur loop control O(min(n, m)) leta hai. 2 · 10^5 cells ke liye ye 2 · 10^5 jod hain.

**Space complexity:** grid rakhne ke liye O(n · m), aur chaal ke liye O(1). (Python reference columns bhi rakhta hai, ek aur O(n · m).)

Dilchasp observations:

- **Rings ki ginti `(min(n, m) + 1) / 2` hai.** Sirf chhoti side maayne rakhti hai.
- **Corners sahi-galat tay karte hain.** Har corner theek 1 side ko do.
- **Patli beech wali ring classic jaal hai,** aur ye sirf tab aati hai jab chhoti side odd ho.
- **Har cell ka formula `min(i, j, n - 1 - i, m - 1 - j)` muft checker hai** har ring problem ke liye.
- **Ring totals ka jod grid ke total ke barabar hai.** Code ke baad ek jaldi self-test.

Humne kaise test kiya:

- Har cell wale formula ne har chhota test check kiya.
- Sirf kinaare wale cells wale grids (`edge` mode) har corner ko bada banaate hain, to corner do baar ginne se jawab bahut badal jaata hai.
- 3 rows aur 1000 columns, aur 1000 rows aur 199 columns wale grids me lambi beech wali row ya column hai, jo gayab `if` checks aur `<` loop ko pakadte hain.
- Jin grids me har paidaavar `10^9` hai, 224 by 224 cells ke saath, ring 1 ko lagbhag `8.9 · 10^11` banaate hain aur `int` total pakadte hain.
- Akeli rows, akele columns aur 1 cell 1-ring wala case test karte hain.
- 2 · 10^5 cells wale grids speed test karte hain.

Aam galtiyan:

- 4 poori sides jodna, har corner do baar ginna.
- `if (top < bottom)` ya `if (left < right)` bhool jaana.
- `<` se loop chalana aur beech wali ring chhod dena.
- `int` total.
- Ring ke baad 4 me se sirf 2 seemaayein khiskaana.

Is chapter ke related problems: `spiral-kth-cell` (wahi clockwise chaal, par `k`-ve cell par rukna), `rotate-layer-k-steps` (har ring ko `k` jagah ghumaana, jiske liye ring ke cells kram se chahiye), aur `zero-rows-cols-marking` (phir se poori rows aur columns, is baar saaf karne ke liye).

Interview follow-ups:

- **Agar har ring ke cells kram se chahiye, sirf jod nahi?** Theek yahi chaal use karo aur cells jodne ki jagah list me daalo. Yahi spiral order hai, ring by ring.
- **Agar "ring `k` ka total" ki kai queries hon?** Saare ring totals ek baar nikaalo (O(n · m)) aur har query O(1) me do. Ya bina chale, 2D prefix sum use karo: ring `k` ring `k` ka rectangle minus ring `k + 1` ka rectangle hai.
- **Ring `k` me kitne cells hain?** `h = n - 2(k - 1)` rows aur `w = m - 2(k - 1)` columns bache hon, to ye `2h + 2w - 4` hai jab dono kam se kam 2 hon, aur `h · w` jab unme se ek 1 ho.
- **Agar har ring ko 1 kadam clockwise ghumaana ho?** Har ring par chalo, pehla cell bacha lo, baakiyon ko chaal ke saath khiskao, aur bachaaya cell ant me rakho. Yahi is loop ka agla level hai.
- **Rings ki jagah diagonals?** Ek diagonal ke cells `i - j` share karte hain; ek anti-diagonal ke cells `i + j` share karte hain. Grid ko group karne ka ye ek aur tareeka hai, jo lesson me dekha.

**Revision card:** 4 seemaayein; `while top <= bottom and left <= right`; dono corners ke saath top row, `top + 1` se right column, bottom row sirf agar `top < bottom`, left column sirf agar `left < right`; saari 4 sikodo; 64-bit total; `(min(n, m) + 1) / 2` rings.

**Har ring 4 sides hai jo 4 corners share karti hain: har corner 1 side ko do, aur chaal par bharosa karne se pehle patli beech wali ring check karo.**
