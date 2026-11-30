## Samasya

**Ek farsh `W × H` cm ka hai (har ek 1 se 10^6) aur ek square tile ki side `s` cm hai (1 se 10^4). Kate tukde dobara use nahi ho sakte. Jitne poore tiles chahiye wo chhapo: `ceil(W / s) × ceil(H / s)`, 64-bit me.**

```text
Input:  250 180 50
Output: 20
```

Ye chapter ki stretch problem hai. Ye 2 aise ideas jodti hai jo aap mil chuke ho: `(a + b − 1) / b` se ceil division, aur aise product ke liye `long long` jo 2·10^9 se aage badhta hai. Mushkil hissa code nahi hai. Mushkil ye tay karna hai ki **kahan** upar round karna hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers, `W`, `H` aur `s`. Starter ne inhe pehle hi `long long` (C, C++) ya `long` (Java) variables me padh liya hai.

- Kya farsh ek tile se chhota ho sakta hai? **Haan**, jaise `1 1 10000`. Tab ek kata hua tile use dhak deta hai: jawab 1 hai.
- Kya koi side `s` ka exact multiple ho sakti hai? **Haan.** Tab us side par koi tile nahi katta.
- Jawab kitna bada ho sakta hai? `s = 1` ke saath ye `W × H` hai, 10^6 × 10^6 = 10^12 tak. Ye `int` ki limit 2147483647 se bahut aage hai.
- Kya `W + s − 1` safe hai? Ye zyada se zyada 10^6 + 10^4 hai, isliye haan, `int` me bhi.

**Output.** Ek poora number, tiles ki ginti.

**Process.** Grid ki tasveer socho. Tiles lambai ke saath `cols` columns aur chaudai ke saath `rows` rows banate hain. Aakhri column farsh se bahar nikal kar kat sakta hai; aakhri row ke saath bhi yahi. Har column me utne hi tiles hain, isliye total `cols × rows` hai.

> **Note:** "Tukde dobara use nahi ho sakte" wahi niyam hai jo tareeka tay karta hai. Iska matlab har side **alag se** upar round hoti hai. Agar tukde jod sakte, to sirf area ginti tay karta.

## Hal tak pahuncho

Chalo kuch farsh haath se tile karte hain.

**Udaharan 1:** `250 180 50` → `20`

Kyun ye example? Ye pehla sample hai. 250 ke saath: 250 / 50 = 5 bilkul. 180 ke saath: 3 tiles 150 cm tak pahunchte hain, isliye aakhri 30 cm ke liye ek 4th chahiye. To 5 × 4 = 20. Area se: 250 × 180 = 45000, aur ek tile 2500 hai, to 45000 / 2500 = 18. Area wala tareeka 18 kehta hai, par jo 2 tiles kam hain wo wahi kate tukde hain jo jod nahi sakte.

**Udaharan 2:** `300 200 100` → `6`

Kyun ye example? Ye doosra sample hai, aur dono sides exact hain. (300 + 99) / 100 = 3 aur (200 + 99) / 100 = 2. Jab kuch bachta nahi, to ceil formula tile nahi jodta. Yahan area wala tareeka bhi 6 deta hai, isiliye exact farsh area wali galti kabhi nahi pakadte.

**Udaharan 3:** `100 100 30` → `16`

Kyun ye example? Dono sides kat-ti hain. 100 / 30 3.33 hai, isliye har taraf 4 tiles, aur 4 × 4 = 16. Area se, 10000 / 900 = 11.1, upar round karke 12. 4 tiles ka farak bada hai, aur yahi is problem ki poori seekh hai.

**Udaharan 4:** `1000000 1000000 1` → `1000000000000`

Kyun ye example? Sabse bada jawab. Har ginti 10^6 hai, jo `int` me fit hoti hai. Unka product 10^12 hai, jo fit nahi hota. Agar `cols` aur `rows` `int` hain, to `cols * rows` `int` me hi nikalta hai aur kahin store hone se pehle overflow ho jaata hai.

**Observations.**

- Har side upar round karke multiply karna, area ko upar round karne se kabhi kam nahi hota. Aksar zyada hota hai.
- Dono tab milte hain jab dono sides `s` ke exact multiples hon.
- Akeli gintiyan kabhi 10^6 paar nahi karti, par product 10^12 tak pahunch sakta hai. Overflow sirf aakhri step me hota hai.
- Agar koi ginti 0 hoti to jawab 0 hota. Aisa nahi ho sakta, kyunki `W` aur `H` kam se kam 1 hain.

### Brute force

Definition ko exact fractions ke saath use karo. Python ka `Fraction` `W / s` ko exact rakhta hai, `math.ceil` use upar round karta hai, aur Python numbers kabhi overflow nahi hote:

```text
cols ← ceil(exact W / s)
rows ← ceil(exact H / s)
PRINT cols × rows
```

Ye saaf sahi hai, isliye achha checker hai. Par C, C++ aur Java me koi `Fraction` nahi, aur product ka size ek asli problem hai.

### Optimal

```text
READ W, H, s                     (64-bit)
cols  ← (W + s − 1) / s
rows  ← (H + s − 1) / s
total ← cols × rows              (64-bit)
PRINT total
```

C aur C++ me `long long` declare karo, aur C me `%lld` se chhapo. Java me `long` aur `in.nextLong()` use karo. Python me `//` aur seedha `*` theek hain. JavaScript me `Math.floor((W + s - 1) / s)` ginti deta hai, aur 10^12 2^53 se bahut neeche hai, isliye `Number` exact rehta hai.

**Ek galat mod.** Area wala tareeka: `ceil(W × H / s²)`. Ye chalaak lagta hai, aur exact farsh ke liye sahi hai. Par ye maan leta hai ki kate tukde chipka kar poore tiles banaye ja sakte hain. `250 180 50` ke liye ye 18 kehta hai, aur team aakhri row me 2 tiles kam pad jaati.

**Ek aur galat mod.** Gintiyon aur total ke liye `int`. Har sample pass hota hai, kyunki numbers chhote hain. `1000000 1000000 1` par `cols * rows` 32 bits me nikalta hai aur ghoom jaata hai. Sirf `total` ko `long long` banana bhi kaafi nahi, agar `cols` aur `rows` abhi bhi `int` hain: multiply pehle hota hai, `int` me. Lesson ka niyam tha `1LL *` use karo ya inputs ko `long long` banao.

**Ek teesra galat mod.** `(W / s) * (H / s)`. Ye floor hai: sirf wo tiles jo poore fit hote hain. Kinaare khaali reh jaate hain. `250 180 50` ke liye ye 5 × 3 = 15 deta hai.

> **Note:** Jab 2 values ka product 2·10^9 paar kar sakta ho, to pakka karo ki `*` se **pehle** kam se kam ek value 64-bit ho. Result wale box ka type ye nahi badalta ki multiply kaise hota hai.

## Code likho

Submit se pehle ye check karo:

- Kya main **har side** ko `(x + s - 1) / s` se upar round karta hoon?
- Kya main 2 gintiyan multiply karta hoon, area ko divide nahi?
- Kya `cols`, `rows` aur `total` teeno 64-bit hain?
- C me kya main `%lld` se chhaapta hoon?
- Kya maine `250 180 50` (20), `300 200 100` (6) aur `1000000 1000000 1` (10^12) test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `250 180 50` par dry-run karte hain.

[[visual:platform-tiles-dry-run]]

| Step | W | H | s | cols | rows | total |
|---|---|---|---|---|---|---|
| read | 250 | 180 | 50 | – | – | – |
| cols | 250 | 180 | 50 | 5 | – | – |
| rows | 250 | 180 | 50 | 5 | 4 | – |
| total | 250 | 180 | 50 | 5 | 4 | 20 |

Phir `20` chhapta hai. Kaagaz par `rows` wali line check karo: (180 + 49) / 50 = 229 / 50 = 4. 49 ne bache hue 30 cm ko 50 ke agle multiple ke paar dhakel diya.

**Time complexity (samay) kya hai?** O(1). Do ceil divisions aur ek multiplication, farsh ka size kuch bhi ho. Brute force bhi O(1) hai. Ek loop jo tiles ek-ek karke lagata, use 10^12 steps tak chahiye hote, jo bahut slow hai.

**Space complexity kya hai?** O(1): 6 number boxes.

**Dilchasp observations.**

- Yahi "har hissa alag se round karo" niyam truck me boxes, rows me kursiyon, ya har chapter ke pages me aata hai jab har chapter naye page se shuru ho.
- Bade tiles ka matlab zyada barbaadi ho sakta hai. 100 cm side par 30 cm ka tile aakhri tile ka 20 cm barbaad karta hai; 25 cm ka tile kuch barbaad nahi karta.
- Kate tiles ki ginti `total − (W / s) × (H / s)` hai: poori grid minus wo tiles jo poore fit hote hain.

**Aam galtiyan.**

- Har side ki jagah area ko upar round karna.
- Ceil ki jagah floor `W / s` use karna.
- Gintiyon ko `int` me rakhna, jisse product overflow hota hai.
- C me `long long` ko `%d` se chhapna.

> **Note:** Round karne ki jagah chunne se pehle poochho "kya bacha hua hissa share ho sakta hai?" Agar nahi, to har hissa alag round karo. Agar haan, to sirf total round karo.

**Related problems.** `floor-division-negatives` dikhata hai ki seedha `/` kab floor nahi hota. `packets-needed-ceil` yahi ceil formula ek quantity ke liye use karta hai, bina product ke.

**Interview follow-up.** Agar tiles rectangle hote, `a × b` cm, aur team sabko kisi bhi taraf ghuma sakti? Tab 2 layouts hain: `ceil(W / a) × ceil(H / b)` aur `ceil(W / b) × ceil(H / a)`. Dono 64-bit me nikaalo aur dono ka `min` chhapo, jo isi chapter ka tool hai.

**Har side ko alag se upar round karo, phir 64-bit me multiply karo: kate tukde jod nahi sakte, aur 10^12 `int` me fit nahi hota.**
