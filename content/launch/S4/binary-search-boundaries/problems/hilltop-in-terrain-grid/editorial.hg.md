## Samasya

**Alag alag heights ka ek `n × m` grid aur columns `c1..c2` (saari rows) ki `q` pattiyan di hain; har patti par diya gaya niyam chalao: beech ka column lo, uska sabse ooncha cell dhoondho, oonche left ya right padosi ki taraf jao (left pehle jaancha jaata hai), aur jab koi ooncha na ho to ruko. Jis cell par niyam rukta hai, use print karo.**

```
Input:
4 6 3
65 68 47 30 52 77
75 82 60 69 89 90
14 32 56 70 50 21
24 66 44 57 53 81
1 6
3 6
1 3

Output:
2 2
3 4
2 2
```

Patti `1 6` ke liye beech ka column 3 hai. Uska sabse ooncha cell row 2 me 60 hai, aur row 2 ke dono padosi, 82 aur 69, oonche hain; niyam pehle left dekhta hai, isliye columns 1 se 2 rakhta hai. Column 1 ka sabse ooncha cell row 2 me 75 hai, aur uska right padosi 82 ooncha hai, isliye wo column 2 par jaata hai. Column 2 ka sabse ooncha cell row 2 me 82 hai, 75 aur 60 se ooncha: niyam row 2, column 2 par rukta hai. Patti ka sabse ooncha cell, row 2, column 6 par 90, bhi hilltop hai, par niyam kabhi wahan nahi jaata.

## Samasya samjho

Turant code par mat koodo. Ye ⭐ stretch problem hai, aur code chhota hai; asli kaam bilkul sahi rehne me aur ye jaanne me hai ki niyam par bharosa kyun kiya ja sakta hai. Chalo ise 1 tukda ek baar me padhte hain.

- **Heights ka grid, sab alag.** Kisi 2 cells ki height same nahi, isliye "ooncha" kabhi tie nahi hota, aur har column ka theek 1 sabse ooncha cell hai.
- **Patti har row rakhti hai,** par sirf columns `c1` se `c2` tak. Ye map ki ek khadi patti hai.
- **Hilltop patti ke andar parkha jaata hai.** Ek cell hilltop hai jab wo apne upar, neeche, left aur right ke **patti ke andar wale** padosiyon se ooncha hai. Patti ke theek bahar wala column ek deewar hai: wo nahi ginta, chahe bahut ooncha ho.
- **Niyam tay hai.** Wo `lo = c1` aur `hi = c2` se shuru hota hai, `mid` neeche round karke leta hai, column `mid` ka sabse ooncha cell use karta hai, **pehle left padosi jaanchta hai**, phir right wala, aur jab koi ooncha na ho to rukta hai.
- **Hum niyam ka cell print karte hain, koi bhi hilltop nahi.** Ek patti me kai hilltops ho sakte hain. **Ye zaroori hai**: patti ka sabse ooncha cell hamesha hilltop hai, par aksar wo jawab nahi hota.

> **Note:** Interview me "2D grid me peak dhoondho" ka aam taur par matlab "koi bhi peak" hota hai, aur alag peak print karne wala jawab bhi sahi hai. Yahan output 1 tay procedure ka theek cell hai, isliye khud se wahi sawaal poochho jo interviewer chahega ki tum poochho: "kya koi bhi sahi jawab chalega, ya ek khaas jawab?" Jab ek khaas jawab ho, to procedure ki har detail (`mid` ki rounding, right se pehle left, deewarein) specification ka hissa hai.

Program ki shakal:

```
read the grid
for each strip (c1, c2):
    run the ranger's rule on columns c1..c2
    print the cell where it stops
```

### Kinaaron par padosi

Patti ke andar ek cell ke 4 se kam padosi ho sakte hain, aur chhoti galtiyan wahin chhupti hain. Row 1 ke cell ka koi "upar" padosi nahi, aur row `n` ke cell ka koi "neeche" padosi nahi. Column `c1` ke cell ka **patti ke andar** koi "left" padosi nahi, chahe column `c1 - 1` map par ho; column `c2` aur "right" ke liye bhi waise hi. 1 column ki patti me koi left ya right padosi hai hi nahi, isliye uska hilltop bas us column ka sabse ooncha cell hai. Aur 1 row ke map me upar ya neeche padosi nahi, isliye wahan hilltop wo cell hai jo apne left aur right padosiyon se ooncha ho: pichhle chapter ka 1D peak.

### Input ke baare me sawaal

- Map kitna bada hai? **`n · m ≤ 10^5`.** Ye `10^5` cells ki 1 row ho sakta hai, `10^5` cells ka 1 column, ya lagbhag `316 × 316` ka square.
- Kya heights alag hain? **Haan, saari.** To hume tie ka koi niyam nahi chahiye.
- Height kitni badi hai? **1 se `10^9`.** Ye `int` me aati hai; hum heights sirf compare karte hain, kabhi jodte nahi.
- Kitni pattiyan? **`10^5` tak.** Jo bhi hum ek patti par karte hain, wo `10^5` baar tak hota hai.
- Patti kitni chaudi hai? **1 column (`c1 = c2`) se poore map tak.**

### Output ke baare me sawaal

- Kya print hota hai? **Har patti ke liye 2 integers: row aur column, dono 1-based.**
- Kya niyam hamesha jawab ke saath rukta hai? **Haan,** statement ye vaada karta hai, aur hum neeche ise saabit karenge. Kisi patti ko kabhi "koi jawab nahi" nahi milta.
- Kya jawab unique hai? **Haan,** kyunki niyam poori tarah tay hai aur heights alag hain.

Ye sawaal chhote hain, par maayne rakhte hain. "`n · m ≤ 10^5`" aur "`10^5` pattiyan" batate hain ki 1 patti kitna kaam le sakti hai. "Deewarein" batata hai ki kin padosiyon se compare karna hai. "1-based" batata hai ki agar 0-based rakhte hain to print karte waqt 1 jodo.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain. Neeche ka har idea inhi par jaancha jaayega.

**Example 1:** Sample 1, patti `1 6` → `2 2`.

**Kyun ye example?** Pehle kadam par dono padosi oonche hain, isliye ye "pehle left" wala kram jaanchta hai. Niyam left jaata hai, phir right, phir rukta hai: 3 kadam, har tarah ki chaal. Aur patti ka sabse ooncha cell, 90, kahin aur hai, isliye ye jaanchta hai ki hum niyam ka cell print karein.

**Example 2:** Sample 2, 1 row ka map `3 1 4 2 5 9 6`, patti `1 7` → `1 1`.

**Kyun ye example?** 1 row ke saath har column ka sabse ooncha cell uska akela cell hai, isliye niyam 1D peak search ban jaata hai. Wo do baar left chalta hai aur column 1 par rukta hai, aur 9 ko kabhi nahi dekhta. Ye dikhata hai ki niyam **ek** hilltop dhoondhta hai, sabse ooncha nahi.

**Example 3:** Sample 2, patti `2 3` → `1 3`.

**Kyun ye example?** Column 2 me 1 hai, aur column 1, patti ke theek bahar, me ooncha 3 hai. Patti ke andar column 1 ek deewar hai aur use nazarandaaz karna hai, isliye niyam iske bajaye right dekhta hai. Jo bhi code map ke padosiyon se compare karta hai, wo yahan galat hota hai.

**Example 4:** Rows `2 1 4`, `7 5 6`, `9 3 8` wala ek `3 × 3` map, patti `1 3` → `3 1`.

**Kyun ye example?** Column 2 ka sabse ooncha cell row 2 me 5 hai, aur row 2 ke dono padosi, 7 aur 6, oonche hain. Niyam left jaata hai aur `3 1` par khatam hota hai; pehle right dekhne wala niyam `3 3` par khatam hota hai. Ye sabse chhota map hai jo dikhata hai ki kram kyun maayne rakhta hai.

**Example 5:** Sample 3, rows `5 1`, `2 6`, `4 3` wala ek `3 × 2` map, patti `1 2` → `1 1`.

**Kyun ye example?** Patti me 2 columns hain, isliye `mid = 1 + (2 - 1) / 2 = 1`, neeche round hokar left column. Uska sabse ooncha cell, 5, apne right padosi 1 ko harata hai, aur niyam wahin rukta hai, halaanki column 2 ka 6 ooncha hai. Upar round karne se pehle column 2 probe hota aur `2 2` print hota.

Chalo Example 1 shuru se haath se karte hain. Pehle hume har column ka sabse ooncha cell chahiye, kyunki niyam har kadam par ye maangta hai.

- Column 1: `65, 75, 14, 24`: sabse ooncha 75, row 2.
- Column 2: `68, 82, 32, 66`: sabse ooncha 82, row 2.
- Column 3: `47, 60, 56, 44`: sabse ooncha 60, row 2.
- Column 4: `30, 69, 70, 57`: sabse ooncha 70, row 3.
- Column 5: `52, 89, 50, 53`: sabse ooncha 89, row 2.
- Column 6: `77, 90, 21, 81`: sabse ooncha 90, row 2.

Ab patti `1 6` par niyam:

1. `lo = 1`, `hi = 6`, `mid = 1 + (6 - 1) / 2 = 3`. Column 3 ka sabse ooncha row 2 me 60 hai. Left: kya `H[2][2] = 82 > 60`? Haan. To `hi = 2`.
2. `lo = 1`, `hi = 2`, `mid = 1`. Column 1 ka sabse ooncha row 2 me 75 hai. Left: `mid = c1`, patti me koi left padosi nahi. Right: kya `H[2][2] = 82 > 75`? Haan. To `lo = 2`.
3. `lo = 2`, `hi = 2`, `mid = 2`. Column 2 ka sabse ooncha row 2 me 82 hai. Left: kya `75 > 82`? Nahi. Right: kya `H[2][3] = 60 > 82`? Nahi. Ruko: jawab row 2, column 2 hai.

Kya `(2, 2)` sach me hilltop hai? Upar 68 hai, neeche 32, left 75, right 60. Sab 82 se neeche. Haan.

Observations:

- **Har kadam ko 1 column ka sabse ooncha cell chahiye.** Kadam ka yahi akela mehenga hissa hai; baaki 2 comparisons hain.
- **Column ka sabse ooncha cell patti par nirbhar nahi.** Har patti saari rows rakhti hai, isliye column 3 ka sabse ooncha cell har poochhne wale group ke liye row 2 me 60 hai. Hum use ek baar dhoondh sakte hain.
- **Har kadam range aadhi karta hai.** Har binary search ki tarah niyam har kadam par `lo..hi` ka lagbhag aadha phenk deta hai, isliye chaudai `w` ki patti zyada se zyada `floor(log2 w) + 1` kadam leti hai: `w = 10^5` ke liye zyada se zyada 17.
- **Loop ki shakal chapter ke plain search jaisi hai.** `lo <= hi`, `mid` neeche round, "mil gaya: ruko", warna `lo` ya `hi` ko `mid` ke paar le jao. Fark test me hai: target se compare karne ke bajaye ye 2 padosiyon se compare karta hai.
- **Jawab ko bilkul waise hi chalana hoga.** Peak dhoondhne ka koi aur tareeka, chahe sahi ho, alag hilltop par ruk sakta hai.

### Theek kitne kadam?

Maan lo range `lo..hi` me `w` columns hain. Tab `mid - lo = (w - 1) / 2` aur `hi - mid = w / 2`, dono neeche round. Left ki chaal `mid - lo` columns rakhti hai, right ki chaal `hi - mid`, aur dono zyada se zyada `w / 2` hain. To har kadam jo rukta nahi, range ko kam se kam aadha karta hai, neeche round: `w → w / 2 → w / 4 → ...`, aur `floor(log2 w)` chaalon ke baad zyada se zyada 1 column bachta hai; agle kadam ko rukna hi hoga (hum saabit karenge ki tab wo chal nahi sakta). To ek patti zyada se zyada `floor(log2 w) + 1` kadam leti hai.

Ise Example 1 par jaancho: `w = 6`, to zyada se zyada `floor(log2 6) + 1 = 3` kadam. Left chaal ne `mid - lo = 2` columns rakhe, right chaal ne 1, aur teesra kadam ruka: theek 3. `w = 10^5` ke liye seema `16 + 1 = 17` hai.

### Ek galat raasta: patti ka sabse ooncha cell print karo

Patti ka sabse ooncha cell patti ki har cheez se ooncha hai, isliye wo pakka hilltop hai. Use print kyun na karein? Ise Example 1 par chalao: patti `1 6` ka sabse ooncha cell row 2, column 6 par 90 hai. Program **`2 6` print karta hai. Lekin ye galat jawab hai!** Jawab `2 2` hai.

**Seekh: output line utni hi dhyan se padho jitna input.** Task us cell ko maangta hai jahan diya gaya niyam rukta hai. Hilltop hona zaroori hai, par kaafi nahi.

### Doosra galat raasta: pehle right dekho

Niyam ke 2 checks symmetric lagte hain, aur kuch learners right wala pehle likhte hain. Ise Example 4 par chalao: column 2 ka sabse ooncha cell row 2 me 5 hai, uska right padosi 6 ooncha hai, to program right jaata hai; column 3 ka sabse ooncha row 3 me 8 hai, apne left padosi 3 se ooncha: `3 3` par ruko. Program **`3 3` print karta hai. Lekin ye galat jawab hai!** Jawab `3 1` hai.

**Seekh: jab dono padosi oonche hon, to 2 checks ka kram raasta tay karta hai.** Kram statement se copy karo, aur `else if` rakho: 1 kadam me dono chaalein kabhi nahi honi chahiye.

### Teesra galat raasta: map ke padosiyon se compare karo

Ek aur chook hai `mid > c1` aur `mid < c2` ke bajaye `mid > 1` aur `mid < m` (ya 0-based code me `mid > 0` aur `mid < m - 1`) jaanchna. Ise Example 3, patti `2 3` par chalao. Column 2 me 1 hai; map ka left padosi, column 1, me 3 hai, jo ooncha hai, to program `hi = 1` kar deta hai. Ab `lo = 2 > hi = 1`, loop khatam hota hai, aur koi cell kabhi chuna hi nahi gaya. Program **kachra print karta hai (hamare version me `0 0`). Lekin ye galat jawab hai!** Jawab `1 3` hai.

**Seekh: patti ke andar columns `c1 - 1` aur `c2 + 1` deewarein hain.** Niyam unhe kabhi nahi dekhta. Ye wahi seekh hai jo is chapter ke doosre problems ki "sirf hisse ke andar search karo".

### Chautha galat raasta: beech ke column ka koi bhi cell lo

Ek lalchaane wala shortcut hai "column ka sabse ooncha cell" chhod kar, maan lo, row 1 ka cell use karna, jaise map 1 row ka ho. Ise rows `3` aur `8` wale `2 × 1` map, patti `1 1` par chalao. Row 1 ka cell 3 hai, patti me uska koi left ya right padosi nahi, to shortcut `1 1` par rukta hai. **Lekin ye galat jawab hai!** Neeche ka cell, 8, ooncha hai, isliye `1 1` hilltop bhi nahi, aur niyam ka jawab `2 1` hai.

**Seekh: column ka sabse ooncha cell hi "upar" aur "neeche" ko safe banata hai.** Niyam sirf left aur right compare karta hai, aur aisa wo isliye kar paata hai kyunki uske haath ka cell pehle hi apne upar aur neeche ke har cell ko harata hai.

### Brute force

Sabse seedha sahi program niyam ko shabdashah follow karta hai: har kadam par column `mid` ke saare `n` cells scan karke sabse ooncha dhoondho.

```
for each strip (c1, c2):
    lo = c1, hi = c2
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        r = 1
        for each row i:                       # n cells
            if H[i][mid] > H[r][mid]: r = i
        if mid > c1 and H[r][mid - 1] > H[r][mid]: hi = mid - 1
        else if mid < c2 and H[r][mid + 1] > H[r][mid]: lo = mid + 1
        else: print r, mid; stop
```

Ye definition se sahi hai: ye khud niyam hai.

Ye kitna slow hai? Ek kadam `n` cells padhta hai, aur ek patti me zyada se zyada lagbhag `log2 m + 1` kadam hain. Sabse bure maps lambe aur patle hain. `n = 10^5` aur `m = 1` ke saath har patti 1 column aur 1 kadam hai, par wo kadam `10^5` cells padhta hai; `10^5` pattiyan `10^10` padhaaiyan banati hain. Hamara sabse bada lamba test, `7 · 10^4` rows aur `10^5` pattiyan, `7 · 10^9` padhaaiyan hai; C++ version wahan 5 second se zyada chalta hai, jabki limit 1 second hai.

**Map ki shakal tay karti hai ki ye kitna slow hai.** `316 × 316` map par ek kadam 316 cells padhta hai aur ek patti zyada se zyada 9 kadam leti hai, to ek patti par lagbhag 2844 padhaaiyan aur `10^5` pattiyon ke liye lagbhag `2.8 · 10^8`: slow, par C++ me naummeedi nahi. `1 × 10^5` map par ek kadam 1 cell padhta hai aur brute force tez hai. Sirf lambe, patle maps ise naummeed banate hain. Isliye is problem ke test plan me jaan bujh kar lambe maps hone chahiye: sirf random square maps slow program ko pass hone denge.

**Ek** hilltop dhoondhne ka ek aur slow par sahi tareeka hai: poori patti, `n · w` cells, ko uske sabse oonche cell ke liye scan karo. Par jaisa pehle galat raaste ne dikhaya, wo niyam ka cell nahi. To is problem ka brute force shabdashah niyam hai, aur fix har kadam ko sasta banana hai.

### Optimal

**Har column ka sabse ooncha cell ek baar pehle se nikaal lo.** `top[c]` ko column `c` ke sabse oonche cell ki row maano. Saare columns ke liye ise nikaalna har cell ek baar padhta hai: O(n · m), zyada se zyada `10^5` padhaaiyan. Tab niyam ka ek kadam ye hai:

```
r = top[mid]
here = H[r][mid]
compare H[r][mid - 1] and H[r][mid + 1] with here (inside the strip only)
```

Ye O(1) hai, to ek patti O(log m) leti hai, aur saari pattiyan milkar O(q log m): zyada se zyada lagbhag `1.7 · 10^6` kadam.

Ye speed hai. Par dhyan se padhne wale ko kisi niyam par sirf isliye bharosa nahi karna chahiye ki statement aisa kehta hai. Chalo 2 vaade saabit karte hain: **niyam rukne se pehle kabhi columns se khaali nahi hota**, aur **jis cell par wo rukta hai wo hilltop hai**. Yahi hissa is problem ko ⭐ banata hai.

**Chinta.** Har baar jab niyam chalta hai, wo column `mid` phenk deta hai. Agar wo `mid = lo` se left chale to? Tab `hi = mid - 1 = lo - 1`, range khaali hai, aur loop bina jawab ke khatam hota hai. Saboot ko dikhana hai ki aisa kabhi nahi hota.

**Deewarein.** Kisi bhi pal column `lo - 1` ko **left deewar** kaho (jab `lo > c1`) aur column `hi + 1` ko **right deewar** (jab `hi < c2`). Deewar hamesha aisa column hai jise niyam pehle hi probe kar chuka, kyunki `lo` aur `hi` sirf `mid + 1` aur `mid - 1` me badalte hain.

**Daava 1 (deewar ka niyam).** Jab bhi left deewar hai, column `lo` me ek cell hai jo left deewar ke **har** cell se ooncha hai. Jab bhi right deewar hai, column `hi` me ek cell hai jo right deewar ke har cell se ooncha hai.

Saboot. Shuru me koi deewar nahi, to dikhane ko kuch nahi. Left deewar sirf us kadam me badalti hai jo `lo = mid + 1` karta hai. Wo kadam isliye hua kyunki `H[r][mid + 1] > H[r][mid]`, jahan `r = top[mid]`, to `H[r][mid]` column `mid` ka sabse ooncha cell hai. To cell `(r, mid + 1)` column `mid` ke har cell se ooncha hai. Kadam ke baad column `mid` nayi left deewar hai aur column `mid + 1` naya `lo`: daava sach hai. Jo kadam `hi = mid - 1` karta hai, wo left deewar ya `lo` ko nahi chhoota, isliye left taraf ke liye daava sach rehta hai. Right taraf wahi tark hai, ulta karke.

**Daava 2 (range kabhi khaali nahi hoti).** Maan lo niyam `lo ≤ mid ≤ hi` wale kadam par hai, aur left chalta hai. Wo left sirf tab chalta hai jab `mid > c1` aur `H[r][mid - 1] > H[r][mid]`. Kya `mid` `lo` ke barabar ho sakta hai? Tab `lo > c1`, to ek left deewar hai, column `lo - 1 = mid - 1`. Daava 1 se column `lo` me koi cell `X` hai jo deewar ke har cell se ooncha hai. Ab numbers ko ek line me rakho:

```
H[r][mid - 1]  >  H[r][mid]  >=  X  >  every cell of column mid - 1  >=  H[r][mid - 1]
```

Pehla `>` left chalne ki wajah hai. `>=` isliye sach hai kyunki `H[r][mid]` column `mid = lo` ka sabse ooncha cell hai, aur `X` usi column ka cell hai. Agla `>` Daava 1 hai. Aakhri `>=` isliye sach hai kyunki `H[r][mid - 1]` column `mid - 1` ka cell hai. To `H[r][mid - 1] > H[r][mid - 1]`: namumkin. To jab niyam left chalta hai, `mid > lo`, aur naya `hi = mid - 1` phir bhi `≥ lo` hai. Wahi tark, ulta karke, dikhata hai ki right ki chaal hamesha `lo ≤ hi` rakhti hai.

To jab tak niyam chalta hai, range kabhi khaali nahi hoti. Aur har kadam jo rukta nahi, range ko chhota karta hai. To zyada se zyada `w` kadamon ke baad, asal me zyada se zyada `floor(log2 w) + 1`, niyam ko teesri branch leni hi padti hai: wo rukta hai.

**Daava 3 (rukne wala cell hilltop hai).** Jab niyam `(r, mid)` par rukta hai:

- **Upar aur neeche:** `r = top[mid]`, to `H[r][mid]` apne column ka sabse ooncha cell hai; uske upar aur neeche ke cells neeche hain (heights alag hain).
- **Left:** ya to `mid = c1`, aur left padosi patti ke bahar hai, ya `H[r][mid - 1] > H[r][mid]` jhooth tha, matlab `H[r][mid - 1] < H[r][mid]`.
- **Right:** waise hi, `mid = c2` ya `H[r][mid + 1] < H[r][mid]` ke saath.

To cell patti ke andar apne saare padosiyon se ooncha hai: ek hilltop. Saboot poora.

Chalo Example 1 me deewarein dekhte hain. Kadam 1 (`hi = 2`) ke baad right deewar column 3 hai, aur Daava 1 kehta hai ki column 2 me ek cell hai jo poore column 3 se ooncha hai: sach me `82 > 60`, aur 60 column 3 ka sabse ooncha hai. Kadam 2 (`lo = 2`) ke baad left deewar column 1 hai, aur column 2 me 82 hai, poore column 1 se ooncha (jiska sabse ooncha 75 hai). Ab `lo = hi = 2`, range me dono taraf deewaron ke saath 1 column hai, aur Daava 2 kehta hai ki niyam kisi deewar me kadam nahi rakh sakta. Wo column 2 par rukta hai, theek jaisa humne haath se paaya.

Aur Example 2, 1 row ka map `3 1 4 2 5 9 6`: kadam 1 column 4 (`2`) probe karta hai, left chalta hai kyunki `4 > 2`, aur column 4 right deewar ban jaata hai; column 3 me 4 hai, deewar ke 2 se ooncha. Kadam 2 column 2 (`1`) probe karta hai, left chalta hai kyunki `3 > 1`; ab right deewar column 2 hai aur column 1 me 3 hai, 1 se ooncha. Kadam 3 column 1 probe karta hai: patti me koi left padosi nahi, aur right par `1 < 3`: ruko. 9 us aadhe me tha jo kadam 1 par phenka gaya, aur saboot ko uski kabhi zaroorat nahi padi: niyam sirf **ek** hilltop ka vaada karta hai.

Example 4 "dono oonche" wala case isi nazar se dikhata hai. Column 2 ka sabse ooncha cell row 2 me 5 hai; 7 aur 6 dono oonche hain, niyam left chalta hai, aur column 2 right deewar ban jaata hai. Daava 1 kehta hai ki column 1 me ek cell hona chahiye jo poore column 2 se ooncha ho, jiska sabse ooncha 5 hai: column 1 me 7 aur 9 hain, to hai. Agle kadam par column 1 ka sabse ooncha row 3 me 9 hai; patti ke andar uska right padosi `H[3][2] = 3` hai, neecha, aur koi left padosi nahi: `3 1` par ruko. Upar 7 hai, aur koi neeche padosi nahi. Ek hilltop.

**Ye raha program ka core C++ me.** Map flat rakha gaya hai: cell `(r, c)`, 0-based, `H[r * m + c]` hai.

```cpp
vector<int> top(m, 0);
for (int c = 0; c < m; c++) {
    int best = 0;
    for (int r = 1; r < n; r++)
        if (H[(size_t)r * m + c] > H[(size_t)best * m + c]) best = r;
    top[c] = best;
}
// 1 strip, c1 and c2 already 0-based:
int lo = c1, hi = c2;
int ar = -1, ac = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = top[mid];
    int here = H[(size_t)r * m + mid];
    if (mid > c1 && H[(size_t)r * m + mid - 1] > here) {
        hi = mid - 1;
    } else if (mid < c2 && H[(size_t)r * m + mid + 1] > here) {
        lo = mid + 1;
    } else {
        ar = r;
        ac = mid;
        break;
    }
}
// print ar + 1 and ac + 1
```

**Aur Java me.**

```java
int[] top = new int[m];
for (int c = 0; c < m; c++) {
    int best = 0;
    for (int r = 1; r < n; r++)
        if (H[r * m + c] > H[best * m + c]) best = r;
    top[c] = best;
}
// 1 strip, c1 and c2 already 0-based:
int lo = c1, hi = c2;
int ar = -1, ac = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = top[mid];
    int here = H[r * m + mid];
    if (mid > c1 && H[r * m + mid - 1] > here) {
        hi = mid - 1;
    } else if (mid < c2 && H[r * m + mid + 1] > here) {
        lo = mid + 1;
    } else {
        ar = r;
        ac = mid;
        break;
    }
}
// print ar + 1 and ac + 1
```

`r * m + c` zyada se zyada `n · m - 1 < 10^5` hai, isliye Java me `int` indexes safe hain; C++ version aadat se `size_t` use karta hai. `ar = -1` wali shuruaat Daava 2 ki wajah se kabhi print nahi hoti, par agar loop kabhi bina ruke khatam ho to ye bug ko turant dikha deti hai.

> **Note:** Yahan ka saboot pattern rakhne laayak hai: **deewaron ke baare me ek invariant**. Bahut si binary searches "behtar taraf jao" jaisi dikhti hain, aur imaandaar sawaal hamesha ye hai "kya jis taraf main jaata hoon wo khaali ho sakti hai, ya main deewar paar kar sakta hoon?" Likho ki har chaal peeche chhode gaye column ke baare me kya guarantee deti hai (yahan: "naya kinaare wala column poori deewar ko harata hai"), aur namumkin inequality chain apne aap nikal aati hai.

**Ye kitna kaam hai?** Map padhna aur `top` nikaalna: lagbhag `10^5` kadam. Har patti: 2 comparisons ke zyada se zyada 17 kadam. `10^5` pattiyon ke liye: lagbhag `1.7 · 10^6` kadam. Limits par brute force ki `10^10` cell padhaaiyon ke saamne.

## Code likho

Agar niyam, deewarein aur `top` saaf hain, to code chhota hai. Pehle sanity checks:

- Kya hum `c1` aur `c2` ko ek baar 0-based me badalte hain, aur print karte waqt row aur column me 1 jodte hain?
- Kya `top[c]` column `c` ke **sabse oonche** cell ki row hai, pattiyon se pehle ek baar nikala hua?
- Kya `mid = lo + (hi - lo) / 2` hai, neeche round?
- Kya hum pehle left padosi `mid > c1` ke saath, aur doosra right `mid < c2` ke saath, ek `if ... else if` me jaanchte hain?
- Kya hum `here = H[top[mid]][mid]` se compare karte hain, aur padosi usi row `r = top[mid]` me padhte hain?
- Kya hum sirf teesri branch me rukte (aur cell likhte) hain?
- Kya sample 1 `2 2`, `3 4`, `2 2` deta hai, aur sample 2 `1 1`, `1 1`, `1 3`?

**Map rakhne ke baare me.** `n` aur `m` bahut badalte hain: `1 × 10^5`, `10^5 × 1` ya `316 × 316`. `n · m` ints ka ek flat array, cell `(r, c)` ko `r * m + c` par rakh kar, `n` chhoti rows banaye bina har shakal ke liye kaam karta hai. `top` nikaalna har column par stride `m` se chalta hai; `10^5` cells ke liye ye har bhasha me tez hai.

**Input ke baare me.** `10^5` tak heights aur `2 · 10^5` patti numbers. C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karo aur output 1 string me banao. Java me `In` class aur ek `StringBuilder`. Python me ek baar `sys.stdin.buffer.read().split()`, aur aakhir me 1 `write`.

**Har version kya karta hai.** Saare 5 map flat rakhte hain, har column par 1 pass se `top` nikaalte hain, aur har patti par wahi loop chalate hain. Python seedha `H[r * m + mid - 1]` padhta hai; 2D list ki zaroorat nahi. C version saavdhaani se `r * m + c` ke liye `long` use karta hai, halaanki gunanfal `10^5` se neeche hai.

**Ek self-check jo testing me rakh sakte ho.** Loop ke baad jawab ke un 4 padosiyon ko jaancho jo patti aur map ke andar hain, aur agar unme se koi ooncha ho to program ko zor se rok do. Ye ek patti par O(1) leta hai, ek chupchaap galat jawab ko pehli kharab patti par crash me badal deta hai, aur seedha Daava 3 jaanchta hai. Submit karne se pehle ise hata do, ya debug flag ke peeche rakho.

**Ise brute force ke saamne jaancho.** 1 se 6 rows aur 1 se 9 columns ke maps, random alag heights, aur random pattiyon ke saath ek stress loop precomputation ko shabdashah niyam ke saamne jaanchta hai. Aise maps jodo jahan odd columns me sabse oonche cells hon (wahan "dono padosi oonche" aksar hota hai), aur aise maps jo ek taraf uthte hon, taaki niyam deewar tak chale. Hamara brute force har jawab par Daava 3 bhi jaanchta hai: wo assert karta hai ki cell patti ke andar har padosi ko harata hai.

[[code-tabs]]

Saare 5 versions `top` ek baar pehle se nikaalte hain aur phir ranger ka niyam bilkul waise hi chalate hain: pehle left check, phir right check, warna ruko.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur har kadam aur har rukna dekhte hain.

[[visual:ranger-hilltop-dry-run]]

Patti `1 6` 3 kadam leti hai: column 3 (60, dono padosi oonche, left jao), column 1 (75, right padosi ooncha, right jao), column 2 (82, ruko). Patti `3 6` turant column 4 par rukti hai, jiska sabse ooncha cell 70 56 aur 50 ko harata hai. Patti `1 3` turant column 2 par rukti hai, wahi 82 jo pehle. Har kadam `top` me 1 lookup aur zyada se zyada 2 comparisons hai.

**Time complexity:** map padhne aur `top` nikaalne ke liye ek baar O(n · m), phir har patti par O(log m): O(1) ke zyada se zyada `floor(log2 (c2 - c1 + 1)) + 1` kadam. Kul O(n · m + q log m).

**Space complexity:** map ke liye O(n · m) aur `top` ke liye O(m).

Dilchasp observations:

- **Binary search ko sorted array ki zaroorat nahi.** Use ek test chahiye jo bataye ki kis aadhe me abhi bhi jawab hai. Yahan test hai "kya koi padosi is column ke sabse achhe cell se ooncha hai?"
- **Column ka sabse ooncha cell 2D ka kaam karta hai.** Ye "upar" aur "neeche" ko apne aap sambhaal leta hai, isliye niyam ko sirf 1 dimension me, left aur right, sochna padta hai.
- **Saboot ek deewar invariant hai.** Har chaal ek deewar peeche chhodti hai jise naya kinaare wala column poori tarah harata hai, isliye niyam kabhi deewar me kadam nahi rakh sakta, aur range kabhi khaali nahi ho sakti.
- **Jo query par nirbhar nahi, use pehle se nikaal lo.** Har patti saari rows rakhti hai, isliye `top[c]` saari `10^5` pattiyon me baanta jaata hai.
- **Structure par binary search, jawab ki value par nahi.** Pichhle problem me humne monotone ginti ke saath value par search kiya. Yahan koi value monotone nahi; search ek local tathya (ooncha padosi) aur ek global guarantee (deewar invariant) ki wajah se kaam karti hai.
- **"Ek hilltop" aur "niyam ka hilltop" alag specifications hain.** Patti ka sabse ooncha cell hilltop hai, par wo galat output hai.

Humne kaise test kiya:

- Brute force, har kadam par poore column ke scan wala shabdashah niyam, ne har chhota test jaancha aur assert kiya ki har jawab hilltop hai.
- Aise maps jahan odd columns oonche aur even columns neeche hain, "dono padosi oonche" ko aam banate hain, aur right-first niyam ko pakadte hain.
- Bahar oonche columns ke bagal wali pattiyan, aur column 1 se shuru ya column `m` par khatam hone wali pattiyan, map ke padosiyon se comparison ko pakadti hain.
- 2-column pattiyan aur bahut si random pattiyan upar round kiye beech ko pakadti hain.
- 1 row ke maps, 1 column ke maps, aur right ya left uthne wale maps 1D case aur deewaron tak ki chaal jaanchte hain.
- Ek `316 × 316` map, ek `1 × 10^5` map, ek `10^5 × 1` map, `10^5` pattiyon wala ek test, aur `10^5` pattiyon wale lambe patle maps limits jaanchte hain aur poore column ke scan ko pakadte hain.

Aam galtiyan:

- Niyam ke cell ke bajaye patti ka sabse ooncha cell, ya koi aur hilltop, print karna.
- Left se pehle right jaanchna, ya 2 alag `if` likhna taaki 1 kadam me dono chaalein ho sakein.
- Patti ki deewaron `mid > c1` aur `mid < c2` ke bajaye `mid > 0` aur `mid < m - 1` jaanchna.
- `mid` upar round karna, jo alag columns probe karta hai.
- Beech ke column ka aisa cell use karna jo uska sabse ooncha nahi, jisse rukne wala cell apne upar ya neeche ke cell se haar sakta hai.
- `top` ek baar nikaalne ke bajaye har patti ke har kadam par column scan karna.
- 0-based rows aur columns print karte waqt `+ 1` bhool jaana.

Is chapter ke related problems: `hill-road-milestone` (1D bitonic list: peak dhoondho, phir har taraf search), `first-tall-enough-pole` (pehle se nikale running maximum par search), `kth-across-three-counters` (aisi gintiyan pehle se nikaalna jo har query baantti hai) aur `median-of-two-shelves-segments` (aisi search jo ek hisse ke andar rehni chahiye). Pichhle chapter se `mountain-peak-index` wo 1D peak search hai jisse ye niyam nikalta hai.

Interview follow-ups:

- **Agar poore map ka koi bhi hilltop kaafi ho, aur sirf 1 query ho?** Niyam ek baar `1..m` par bina precompute ke chalao: O(n log m), kyunki sirf lagbhag `log m` columns hi kabhi scan hote hain. Ek O(n + m) tareeka bhi hai jo baari baari rows aur columns aadha karta hai aur "ab tak dekha gaya sabse achha cell" rakhta hai, par uska saboot lamba hai.
- **Agar pattiyan aadi hon (saare columns, rows `r1..r2`)?** Bhoomikayein badlo: har row ka sabse ooncha cell pehle se nikaalo aur rows par binary search karo.
- **Agar query koi bhi rectangle ho, rows `r1..r2` aur columns `c1..c2`?** Tab column ka sabse ooncha cell rows par nirbhar hai, aur `top` baanta nahi ja sakta. Har column par ek range maximum structure (sparse table) row range me har column ka sabse ooncha cell O(1) me deta hai, isliye O(n · m log n) preprocessing ke baad har kadam O(1) rehta hai.
- **Agar heights dohra sakti hon?** Wahi niyam, wahi strict `>` ke saath, phir bhi rukta hai, aur uska cell har padosi se "neecha nahi" hota hai; saboot sahi jagahon par `>` ki jagah `≥` ke saath chal jaata hai. Par column ka sabse ooncha cell ab unique nahi, isliye statement ko batana hoga ki kaunsa use karein (jaise sabse upar wala), warna output unique nahi.
- **Ek patti me kitne hilltops ho sakte hain?** Bahut. Oonche aur neeche cells ka checkerboard lagbhag aadhe cells ko hilltop bana deta hai, isliye "koi bhi hilltop" kamzor vaada hai aur "is niyam ka hilltop" output ko unique banane ka akela tareeka hai.
- **Columns kyun, rows kyun nahi?** Dono chalte hain. Lambi taraf ko aadha karne se kadamon ki ginti badi dimension ke `log` par rehti hai; `top` pehle se nikala ho to har kadam ki keemat dono tarah O(1) hai.

**Revision card:** `top[c]` pehle se nikaalo, har column ke sabse oonche cell ki row; har patti par `lo = c1, hi = c2` chalao, `mid` neeche round, `H[top[mid]][mid]` ko left padosi (agar `mid > c1`) phir right (agar `mid < c2`) se compare karo, oonche ki taraf jao, warna ruko; deewar invariant saabit karta hai ki range kabhi khaali nahi hoti aur rukne wala cell hilltop hai; O(n · m + q log m).

**Binary search par tab bharosa kiya ja sakta hai jab har chaal ek aisi deewar peeche chhode jise bachi hui range saabit taur par harati hai: wo invariant likh do, aur "ye hamesha rukta hai" aur "jahan rukta hai wo sahi hai" dono 1 chhoti inequality chain se nikal aate hain.**
