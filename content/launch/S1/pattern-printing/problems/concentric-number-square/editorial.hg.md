## Samasya

**Kanmani Thanjavur ke ek mandir ke talaab ki pathar ki seedhiyon ka naksha banati hai. Size `n` (1 ≤ n ≤ 100) ke liye ek `n × n` square chhaapo. Row `i` aur column `j` wale cell me uska ring number hai, `min(i, j, n + 1 − i, n + 1 − j)`. Ek row ke numbers ko single spaces se alag karo.**

```text
Input:  4
Output: 1 1 1 1
        1 2 2 1
        1 2 2 1
        1 1 1 1
```

Ab tak ek row runs se banti thi: kuch spaces, phir kuch stars. Yahan koi run kaam nahi karta, kyunki numbers har row ke andar badhte aur ghatte hain. Iski jagah har cell ko apna chhota formula milta hai. Patterns ke baare me sochne ka ye ek naya aur bahut kaam ka tareeka hai.

## Samasya samjho

**Input.** Ek poora number `n`. Ye aapke liye pehle se padha hua hai.

- Output kitna bada hai? `n` rows, har ek me `n` numbers.
- Ring kya hai? Square ka bahar wala border ring 1 hai. Use hata do, to jo bacha uska border ring 2 hai, aur aise hi centre tak.
- Sabse bada number kya hai? Centre wali ring. `n = 5` ke liye wo 3 hai; `n = 4` ke liye 2. Aam taur par ye `(n + 1) / 2` hai, neeche round kiya hua.
- Kya koi padding hai? Nahi. 12 jaisa number waise hi likha jaata hai, agle number se pehle ek space ke saath. Numbers 2 digit ke hote hi columns seedh me nahi rehte.
- `n = 1` par kya aata hai? Akela number `1`.

**Output.** `n` rows, upar se neeche.

> **Note:** Space 2 numbers ke **beech** chhaapo, har number ke baad nahi. Surakshit aadat: row ke pehle number ko chhod kar har number se pehle ek space chhaapo.

## Hal tak pahuncho

Cell `(i, j)` 4 sides me se har ek se kitna door hai? Aise gino ki side par baitha cell 1 door ho.

- Upar se: `i`. Row 1 se 1 aata hai.
- Left se: `j`. Column 1 se 1 aata hai.
- Neeche se: `n + 1 − i`. Row `n` se `n + 1 − n = 1` aata hai.
- Right se: `n + 1 − j`. Column `n` se 1 aata hai.

Cell ki ring **sabse paas** wali side tay karti hai. Ring 2 ka cell apni sabse paas wali side se 2 kadam door hai, chahe baaki sides se wo kitna bhi door ho. Isliye ring 4 dooriyon me sabse chhoti hai.

`n = 5` ki row 2 ka kaam ye hai:

| j | upar `i` | left `j` | neeche | right | min |
|---|---|---|---|---|---|
| 1 | 2 | 1 | 4 | 5 | 1 |
| 2 | 2 | 2 | 4 | 4 | 2 |
| 3 | 2 | 3 | 4 | 3 | 2 |
| 4 | 2 | 4 | 4 | 2 | 2 |
| 5 | 2 | 5 | 4 | 1 | 1 |

To row 2 hai `1 2 2 2 1`.

**Udaharan 1:** `n = 4` se upar wala square aata hai, beech me 2s ke saath

Kyun ye example? Ye pehla sample hai. Even `n` me centre ring ek 2 × 2 block hai, akela cell nahi.

**Udaharan 2:** `n = 7` me 4 rings hain, aur uska centre ek cell hai jisme 4 hai

Kyun ye example? Ye doosra sample hai. Odd `n` ka ek hi centre hota hai, aur saari 4 rings ek saath dikhti hain.

**Udaharan 3:** `n = 1` se `1` aata hai

Kyun ye example? Akela cell ring 1 hai. `n − i` wala formula yahan `1 − 1 = 0` deta hai, jo off-by-one ko turant dikha deta hai.

**Udaharan 4:** `n = 19` ke centre me 10 hai

Kyun ye example? Ye pehla size hai jisme 2 digit ka number aata hai. Row bas lambi ho jaati hai; seedh ke liye koi spaces nahi jodte.

**Observations.**

- Square ki 4 mirror lines hain: beech ka column, beech ki row aur dono diagonals.
- Row `i` aur row `n + 1 − i` ek jaisi hain, aur column `j` aur column `n + 1 − j` bhi.
- Ring `k`, side `n − 2(k − 1)` wale square ka border hai. Ye baat tum `spiral-number-square` me use karoge.

### Brute force

Square ko pyaaz ki tarah chheelo. Har cell ke liye ring `k = 1` se shuru karo. Jab tak cell ring `k` ke border par nahi hai, `k = k + 1` se andar badho. Cell ring `k` ke border par hai jab `i = k`, `j = k`, `i = n + 1 − k` ya `j = n + 1 − k`.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        k ← 1
        WHILE NOT (i = k OR j = k OR i = n + 1 − k OR j = n + 1 − k):
            k ← k + 1
        PRINT k, with a space before it if j > 1
    PRINT a line break
```

Ye sahi hai, aur rings wale idea ko bilkul shabdon me follow karta hai. Par isme ek teesra loop chahiye, har cell ke liye `n / 2` kadam tak.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        k ← min(i, j, n + 1 − i, n + 1 − j)
        PRINT k, with a space before it if j > 1
    PRINT a line break
```

**Ek galat mod: `min` ki jagah `max`.** "Ring dooriyon se tay hoti hai" sun kar sabse badi doori lene ka mann karta hai. Tab corners ko `n` milta hai, sabse bada number, aur picture ulti ho jaati hai. Yaad rakho: ek paas wali side hi cell ko bahar wali ring me rakhne ke liye kaafi hai.

**Ek aur galat mod: neeche ke liye `n − i`.** Row `i` se neeche ke kinare tak ki doori `n − i` jaisi lagti hai. Par tab neeche wali row ki doori 0 hoti hai, aur poori aakhri row aur aakhri column 0 chhaapte hain. Apna formula kinare par jaancho: row `n` ko 1 dena chahiye.

> **Note:** C me minimum ko 3 `if` checks ki tarah likho: `k = i` se shuru karo, phir agar `j`, `n + 1 − i` ya `n + 1 − j` chhota ho to `k` ko chhota karo. C++ aur Java me `min` ke andar `min` likho.

## Code likho

Submit karne se pehle ye jaancho:

- Kya neeche ki doori `n + 1 − i` hai, aur right ki doori `n + 1 − j`?
- Kya tum 4 dooriyon ka **minimum** lete ho?
- Kya 2 numbers ke beech bilkul ek space hai, aur row ki shuruaat me koi nahi?
- Kya 2 digit wale numbers bina padding ke waise hi chhapte hain?
- `n = 1` ke liye kya aap `1` chhaapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 4`, par code ka dry run karte hain.

[[visual:concentric-dry-run]]

| i | j = 1 | j = 2 | j = 3 | j = 4 | chhapi row |
|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | `1 1 1 1` |
| 2 | 1 | 2 | 2 | 1 | `1 2 2 1` |
| 3 | 1 | 2 | 2 | 1 | `1 2 2 1` |
| 4 | 1 | 1 | 1 | 1 | `1 1 1 1` |

Cell `(3, 2)` ke liye: upar 3, left 2, neeche 2, right 3, isliye ring 2 hai.

**Time complexity (samay) kya hai?** `n^2` cells hain aur har ek me tay kaam hota hai, isliye ye O(n^2) hai. Brute force har cell par `n / 2` kadam tak le sakta hai, isliye sabse bure case me wo O(n^3) hai.

**Space complexity kya hai?** Chalte chalte chhaapo to O(1) extra.

> **Note:** "Har cell ka ek formula" ek taakatwar auzaar hai. Jab bhi koi pattern runs ki tarah batana mushkil ho, ye poocho: cell `(i, j)` me kya hai? Phir 2 nested loops baaki kaam kar dete hain.

**Aam galtiyan.**

- `min` ki jagah `max`.
- `n + 1 − i` ki jagah `n − i`, jo neeche wali row par 0 chhaapta hai.
- 2 numbers ke beech space nahi, isliye `1 1 1` ban jaata hai `111`.
- 1 digit wale numbers ko seedh me laane ke liye padding. Statement sirf single spaces maangta hai.

**Related problems.** `spiral-number-square` isi ring number se shuru hota hai aur uspar poora spiral banata hai. `hollow-diamond-outline` sides ki jagah beech wali row se doori naapta hai. `butterfly-wings` ki 2 mirror lines hain, jabki is square ki 4.

**Interview follow-up.** Wahi square kaise chhaapoge, par centre ring 1 aur bahar wali ring sabse bada number ho? Maano `m` centre ring hai, `(n + 1) / 2` neeche round kiya hua. Tab `k` ki jagah `m + 1 − k` chhaapo.

**Har cell ke liye uski 4 dooriyon `i`, `j`, `n + 1 − i` aur `n + 1 − j` me sabse chhoti lo, aur numbers ke beech ek space ke saath chhaapo.**
