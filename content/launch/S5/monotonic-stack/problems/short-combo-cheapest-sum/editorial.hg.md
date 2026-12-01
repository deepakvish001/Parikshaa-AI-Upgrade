## Samasya

**Daam `a[1..n]` aur ek seema `W` di hai; lagaatar dishes ke har block `l..r` ka minimum jodo jisme `r − l + 1 ≤ W`. Akeli dishes ginti hain. `n` aur `W` `10^5` tak ho sakte hain, aur jod lagbhag `5 · 10^15` tak ja sakta hai.**

```text
Input              Output
6 3                41
4 2 5 2 3 6
```

Akeli dishes `4 + 2 + 5 + 2 + 3 + 6 = 22` deti hain. Jode `4 2`, `2 5`, `5 2`, `2 3` ka deal price 2 hai aur `3 6` ka 3: 11 aur. Teen ke blocks, `4 2 5`, `2 5 2`, `5 2 3` aur `2 3 6`, sab ka deal price 2: 8 aur. Chaar ya zyada dishes ke blocks yahan combo nahi hain. Kul `22 + 11 + 8 = 41`.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Minimum ka jod" wali problems me zaroori sawaal hain "agar do elements minimum par barabar hon to?", "kaunse blocks allowed hain?" aur "jod kitna bada ho sakta hai?". Yahan doosre sawaal ka jawab naya hai: har block allowed nahi, sirf chhote.

Statement ko uske **key hisson** me todte hain:

- Combo dishes ka ek **lagaatar** block `l..r` hai.
- Uski lambai `r − l + 1` **zyada se zyada `W`** honi chahiye. Lambe blocks bas combo nahi hain aur kuch nahi jodte.
- Uska deal price block ka **minimum** daam hai.
- **Akeli dish** ek combo hai (lambai 1, aur `W ≥ 1`), to har daam kam se kam ek baar judta hai.
- Agar combo me minimum **kai baar** aaye, to bhi combo use **ek baar** jodta hai.
- Hum ek number print karte hain, saare combos par **jod**.

Kitne combos hain? Har lambai `k` ke liye, 1 se `W` tak, `n − k + 1` blocks hain, to ginti `n + (n − 1) + ... + (n − W + 1)` hai. Pehle sample par ye `6 + 5 + 4 = 15` combos hain. `n = W = 10^5` par ye `5000050000` hai. Har ek ko dekha ja sakta hai, par samay me nahi.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def short_combo_total(a, W):
    # a: dish prices in counter order
    # W: the largest number of dishes in a combo
    # return: the sum of min(a[l..r]) over all l <= r with r - l + 1 <= W
    ...
```

Andar kya hoga abhi nahi pata. Par lesson ne "saare blocks par minimum ka jod" ke liye ek auzaar pehle hi diya hai: har block ko **ek** sabse sasti dish ko do, aur har dish ke liye gino use kitne blocks milte hain. Ye problem wahi cheez ek extra niyam ke saath poochhti hai, lambai ki seema. Saara kaam ye dekhne me hai ki woh niyam ginti ke saath kya karta hai.

### Input ke baare me sawaal

- Kitni dishes? **1 se `10^5` tak.**
- `W` kitna bada? **1 se `n` tak.** `W = 1` par sirf akeli dishes combo hain; `W = n` par har block combo hai, aur problem lesson ka saada minimums ka jod ban jaati hai.
- Kaunse daam? **1 se `10^6` tak ke integers.**
- Kya daam dohra sakte hain? **Haan.** Minimum par barabari allowed hai aur use aise sambhaalna hai ki har combo ek baar gina jaaye.
- Kya line sorted hai? **Nahi.**

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Kya do dishes sabse saste par barabar ho sakti hain?" tay karta hai ki ek stack barabar daam pop karega aur doosra nahi. "Kya har block combo hai?" tay karta hai ki hum do chaudaiyan guna kar sakte hain, ya dhyaan se ginna padega.

### Tareeke ke baare me sawaal

- Kya har combo dekh sakte hain? **Sahi hai, par `5 · 10^9` combos tak** jab `W` `n = 10^5` ke paas ho. Bahut dheema.
- Kya lesson ke "pichhla chhota" aur "agla chhota" use kar sakte hain? **Haan**, woh ab bhi batate hain ki kin blocks ki sabse sasti dish `i` hai. Naya hissa un blocks me se sirf chhote rakhna hai.
- Kya sliding window madad karta hai? Fixed lambai ka window **ek** lambai `k` ke har block ka minimum `O(n)` me deta hai. Ise 1 se `W` tak har `k` ke liye karna phir se `O(n · W)` hai.

### Kaam ke kram ke baare me sawaal

- Kya har combo theek **ek** dish ko diya ja sakta hai? **Haan**: uski **sabse left** sabse sasti dish ko. Tab dishes par "daam guna use mile combos ki ginti" ka jod har combo ko theek ek baar ginta hai.
- Kya dish ko mile combos ki ginti unhe **list kiye bina** nikal sakte hain? Yahi is problem ka sawaal hai. Hum dekhenge ki ye ek chhoti ginti paheli hai jiska closed formula hai.

### Output ke baare me sawaal

- Sabse chhota jawab kya hai? **`n`**, jab har daam 1 ho aur `W = 1`: daam 1 ki `n` akeli dishes.
- Sabse bada? Saare daam `10^6` aur `W = n = 10^5`: `5000050000 · 10^6 ≈ 5 · 10^15`. Ye `2147483647` se bahut aage hai. **64-bit.** Ye phir bhi `2^53` se neeche hai, to JavaScript number ise exact rakhta hai.
- Kya modulus hai? **Nahi.** Exact jod print hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 7, W = 1
combos: 7
answer 7
```

**Kyun ye example?** Ek dish, ek combo. Ye jaanchta hai ki akeli dishes ginti hain.

```text
a = 3 5, W = 1
combos: 3, 5 (the pair is too long)
answer 8
```

**Kyun ye example?** `W = 1` par joda `3 5` combo nahi hai. Jawab bas daamon ka jod hai.

```text
a = 3 5, W = 2
combos: 3, 5, 3 5
answer 3 + 5 + 3 = 11
```

**Kyun ye example?** Wahi dishes `W = 2` ke saath: ab joda combo hai, aur uska deal price 3 hai.

```text
a = 5 5 5 5, W = 2
combos: 4 single dishes and 3 pairs, each with deal price 5
answer 35
```

**Kyun ye example?** Ye doosra sample hai. Har jode ki **do** sabse sasti dishes hain, par uska deal price ek baar judta hai: `7 · 5 = 35`, 50 nahi.

```text
a = 4 2 5 2 3 6, W = 3
answer 41
```

**Kyun ye example?** Ye pehla sample hai. Dono 2 kai blocks ki sabse sasti dishes hain, par unme se kuch blocks bahut lambe hain. Seema ke bina is line ka minimums ka jod 53 hai.

Jo dikhta hai woh likhte hain:

- Har combo ki ek sabse sasti dish hai. Agar har combo ko uski **sabse left** sabse sasti dish ko dein, to har combo ka theek ek maalik hai.
- Dish `i` block `l..r` ki maalik theek tab hai jab `l ≤ i ≤ r`, `l..i − 1` ki har dish `a[i]` se **mehngi** ho (warna left ki koi dish pehle wali sabse sasti dish hoti), aur `i + 1..r` ki har dish **kam se kam** `a[i]` ki ho.
- To dish `i` ke blocks "`L` ke baad shuru, `R` se pehle khatam" hain, jahan `L` left me sabse paas ki `≤ a[i]` daam wali dish hai aur `R` right me sabse paas ki `< a[i]` daam wali dish. Ye theek lesson wala setup hai.
- Seema ke bina dish `i` `(i − L) · (R − i)` blocks ki maalik hai. Seema **ke saath** sirf unme se zyada se zyada `W` dishes wale.

### Brute force

Har pehli dish se, chalte minimum ke saath zyada se zyada `W` dishes right chalo aur use jodo:

```python
def short_combo_total(a, W):
    total = 0
    n = len(a)
    for l in range(n):
        low = a[l]
        for r in range(l, min(n, l + W)):
            low = min(low, a[r])
            total += low
    return total
```

Ye sahi hai, aur yahi "seedha" tareeka hai. Ye `n + (n − 1) + ... + (n − W + 1)` kadam leta hai, yaani **`O(n · W)`**: `W` chhota ho to theek, par `W` `n = 10^5` ke paas ho to lagbhag `5 · 10^9` kadam. Hamare anti tests `W` `50000` se `n` tak lete hain, to ye chalna un par samay se bahar jaata hai. `W = 1000` wale tests par ye pass ho jaata, isliye sirf chhote `W` wala test speed ke baare me kuch saabit nahi karta. Seema `W` input ka hissa hai, aur dheema tareeka theek tab dheema hai jab `W` bada ho.

Kya tez ho sakta hai? Aam dabbe dekhte hain:

- Har lambai ke liye sliding-window minimum ke saath `O(n · W)`: upar wale chalne se behtar nahi.
- Range minimums ke liye sparse table ke saath `O(n log n)`: ye "`l..r` ka minimum" `O(1)` me deta hai, par poochhne ke liye ab bhi `O(n · W)` blocks hain.
- **Stacks** aur **har dish ki ginti** ke saath `O(n)`: lesson ka contribution idea. Har dish apni seemayein `L` aur `R` amortised `O(1)` me paati hai, aur phir hamein uske chhote blocks ki ginti `O(1)` me chahiye. Agar ginti ban jaaye, to yahi hamara dabba hai.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likho. Aakhri wala, "seema ke saath dish apne `(i − L) · (R − i)` me se sirf chhote blocks ki maalik hai", theek batata hai kya naya hai: seemayein pehle jaise milti hain, sirf ginti badalti hai.

**Galat raasta 1: seema bhool jaao.** Lesson ka code jaisa hai waisa lena lubhaata hai: har dish ke liye `(i − L) · (R − i) · a[i]` jodo. Pehle sample par ye 41 nahi, 53 deta hai. 12 extra rupaye chaar, paanch aur chhe dishes ke blocks se aate hain (`6 + 4 + 2 = 12`), sab dono 2 ke. **Seekh: jab problem kisi jaani hui problem me ek niyam jode, to jaane hue tareeke me theek woh jagah dhoondho jahan niyam lagta hai. Yahan woh ginti `(i − L) · (R − i)` hai, aur kuch nahi.**

### Optimal

Pehle seemayein dhoondhte hain, theek lesson jaise. Dishes ko 1 se `n` tak number do. Har dish `i` ke liye:

- `L[i]` left me sabse paas ki position hai jiska daam `≤ a[i]` ho, ya 0 agar koi nahi.
- `R[i]` right me sabse paas ki position hai jiska daam `< a[i]` ho, ya `n + 1` agar koi nahi.

Ek taraf `≤` hai aur doosri taraf `<`. Isse har block ki maalik **sabse left** sabse sasti dish banti hai: jis block me sabse saste daam ki do dishes hon, uski maalik left wali hai, kyunki right wali left wali ko apna `L` dekhti hai aur uske paar nahi ja sakti. Do stacks ye seemayein `O(n)` me dete hain: left se right chalte hue, jab tak top ka daam `> a[i]` ho pop karo, aur jo top bachta hai woh `L[i]` hai; right se left chalte hue, jab tak top ka daam `≥ a[i]` ho pop karo, aur jo top bachta hai woh `R[i]` hai.

Ab maano `a = i − L[i]` aur `b = R[i] − i` (is hisse me `a` aur `b` ye do numbers hain, daam nahi). Dish `i` ka block `L[i] + 1..i` me kisi `l` par shuru hota hai aur `i..R[i] − 1` me kisi `r` par khatam. Use do numbers se batao:

- `x = i − l + 1`: woh left me kitna jaata hai, dish `i` ko milakar. To `x` 1..a hai.
- `y = r − i + 1`: woh right me kitna jaata hai, dish `i` ko milakar. To `y` 1..b hai.

Tab block me `r − l + 1 = x + y − 1` dishes hain: dish `i` `x` aur `y` dono me gini gayi hai, to use ek baar ghataate hain. Dish `i` ke jo blocks **combos** hain woh pairs `(x, y)` hain jinme `1 ≤ x ≤ a`, `1 ≤ y ≤ b` aur `x + y − 1 ≤ W`. Maano `ways(a, b, W)` unki ginti hai. Tab:

```text
answer = sum over i of  ways(a_i, b_i, W) · price_i
```

Pehle sample ke pehle 2 (dish 2) ke pairs banaate hain: `L = 0`, `R = 7`, to `a = 2` aur `b = 5`, `W = 3` ke saath. Har khaana lambai `x + y − 1` hai, aur star combo dikhata hai:

```text
          y=1   y=2   y=3   y=4   y=5
x=1       1*    2*    3*    4     5
x=2       2*    3*    4     5     6
```

To dish 2 10 blocks ki maalik hai, par unme se sirf 5 combos hain: `2`, `2 5`, `2 5 2`, `4 2` aur `4 2 5`. Combo wale khaane hamesha upar left kone me ek "seedhi" banaate hain: har row `y` values ka ek prefix hai, aur har row apne upar wali row se ek chhoti hai, jab tak rows khatam na hon ya seedhi kinaare `y = b` se na takraaye.

Yahi shakal ginti deti hai. Ek row `x` fix karo. Tab `y` 1 se `min(b, W − x + 1)` tak ho sakta hai, to row me `min(b, W − x + 1)` combos hain (agar ye positive ho). `x > W` wali rows me koi nahi, kyunki `y = 1` hi `x > W` dishes deta hai. To:

```text
ways(a, b, W) = sum for x = 1 .. min(a, W) of  min(b, W - x + 1)
```

Is jod me `W` tak terms hain, aur har dish ke liye ise karna phir se `O(n · W)` hoga. Par terms ki shakal saral hai: jab tak `W − x + 1 ≥ b`, term `b` hai (poori row fit hoti hai); uske baad term `W − x + 1` hai, jo har row me 1 girta hai. To rows ko do hisson me baantte hain:

- Maano `A = min(a, W)`, un rows ki ginti jinme koi combo ho sakta hai.
- Row `x` **poori** hai (saare `b` khaane combos) jab `W − x + 1 ≥ b`, yaani `x ≤ W − b + 1`. Maano `c` poori rows ki ginti hai: `c = W − b + 1`, par kam se kam 0 aur zyada se zyada `A`.
- Poori rows `c · b` jodti hain.
- Baaki rows, `x = c + 1 .. A`, har ek `W − x + 1` jodti hai. Ye values `W − c` se `W − A + 1` tak girti hain, lagaatar integers. Unka jod integers `lo..hi` ka jod hai jahan `lo = W − A + 1` aur `hi = W − c`, jo `hi(hi + 1) / 2 − (lo − 1) lo / 2` hai (aur 0 agar `hi < lo`).

Dhyaan do ki `lo ≥ 1`, kyunki `A ≤ W`. To doosre hisse ka har term positive hai, aur hum kabhi "negative row" nahi jodte.

Dish 2 par jaanchte hain: `a = 2`, `b = 5`, `W = 3`. `A = min(2, 3) = 2`. `c = 3 − 5 + 1 = −1`, badhakar 0: koi poori row nahi. `lo = 3 − 2 + 1 = 2`, `hi = 3 − 0 = 3`, aur `2 + 3 = 5`. Paanch combos, chitra jaise.

Aur dish 4 par, doosra 2: `L = 2` (dish 2 ka daam 2 hai, jo `≤ 2` hai), `R = 7`, to `a = 2`, `b = 3`. `A = 2`. `c = 3 − 3 + 1 = 1`: ek poori row, `1 · 3 = 3` jodti. `lo = 3 − 2 + 1 = 2`, `hi = 3 − 1 = 2`, 2 jodta. Kul 5. Combos hain `2`, `2 3`, `2 3 6` (row `x = 1`, poori) aur `5 2`, `5 2 3` (row `x = 2`). Block `2 5 2` inme **nahi** hai, halaanki usme dish 4 hai: uski maalik dish 2 hai, sabse left sabse sasti dish. Yahi barabari ka niyam kaam karte hue.

Ye raha poora pehla sample, dish dar dish. Positions 1-based hain, aur koi seema na ho to `L = 0` aur `R = n + 1 = 7`.

```text
dish  price  L  R   a  b   a*b  ways  adds  total
1     4      0  2   1  1   1    1     4     4
2     2      0  7   2  5   10   5     10    14
3     5      2  4   1  1   1    1     5     19
4     2      2  7   2  3   6    5     10    29
5     3      4  7   1  2   2    2     6     35
6     6      5  7   1  1   1    1     6     41
answer 41
```

Is table par do jaanch aasaan hain. Column `ways` ka jod `1 + 5 + 1 + 5 + 2 + 1 = 15` hai, combos ki woh ginti jo shuru me gini thi: har combo ka theek ek maalik hai. Column `a*b` ka jod 21 hai, 6 dishes ke **saare** blocks ki ginti, aur `sum a*b · price = 53` galat raasta 1 ka bina seema wala jawab hai. Columns ka farak, `21 − 15 = 6`, bahut lambe blocks ki ginti hai: lambai 4 ke teen, lambai 5 ke do, lambai 6 ka ek.

Doosra sample, `5 5 5 5` aur `W = 2`, barabari ka niyam ek baar aur dikhata hai:

```text
dish  price  L  R   a  b   ways  adds  total
1     5      0  5   1  4   2     10    10
2     5      1  5   1  3   2     10    20
3     5      2  5   1  2   2     10    30
4     5      3  5   1  1   1     5     35
answer 35
```

Har dish ka `L` theek uske bagal me hai (left ki barabar dish `≤` ginti hai), to `a = 1`: dish sirf un blocks ki maalik hai jo usi se **shuru** hote hain. Dish 1 `5` aur `5 5` ki maalik hai (lambai 3 aur 4 ke blocks bahut lambe hain), dish 4 sirf khud ki. Saat combos, har ek ek baar.

> **Note:** Formula ke do hisse hain kyunki seedhi do alag deewaron se kat sakti hai: right deewar `y = b` (agli sasti dish) aur tirchhi deewar `x + y − 1 = W` (lambai ki seema). Jab `W` bahut bada ho, sirf right deewar maayne rakhti hai aur `ways = a · b`; jab `W` chhota ho, sirf tirchhi. `c` ko seema me baandhna dono ko ek saath sambhaalta hai.

Formula ko do chhoron par jaanchte hain. Agar `W ≥ a + b − 1`, to `i` ka har block kaafi chhota hai. Tab `A = a`, `c = W − b + 1 ≥ a` `a` par ruk jaata hai, poori rows `a · b` jodti hain, aur doosra hissa khaali hai (`hi = W − a < lo = W − a + 1`). To `ways = a · b`, lesson ki ginti. Agar `W = 1`, to `A = 1`, `c = min(1, 2 − b)`, jo `b = 1` par 1 hai aur warna 0; dono tarah `ways = 1`. Har dish theek ek combo ki maalik hai, khud ki, aur jawab daamon ka jod hai. Dono sahi hain.

**Galat raasta 2: dono taraf barabar daamon ke paar chalna.** Agar dono stacks barabar daam bhi pop karein (dono me `≥`), to dono seemayein strictly sasti dishes ban jaati hain. Tab dish left ke barabar padosi ke paar chali jaati hai, aur do barabar sabse sasti dishes wale block ki maalik **dono** hoti hain. `5 5 5 5` aur `W = 2` par har joda `5 5` do baar gina jaata hai: 35 ki jagah `4 · 5 + 2 · 3 · 5 = 50`. **Seekh: barabari me theek ek taraf barabar values par rukna chahiye. Kaunsi taraf, farak nahi padta, par ek ko rukna hi hai.**

**Galat raasta 3: `x + y ≤ W`.** Sochna aasan hai "block left me `x` aur right me `y` jaata hai, to usme `x + y` dishes hain". Par `x` aur `y` dono dish `i` ko ginte hain. `x + y ≤ W` ke saath theek `W` dishes ka har block chhoot jaata hai, aur `W = 1` par koi combo gina hi nahi jaata. Pehle sample par ye 41 ki jagah 33 deta hai: teen ke chaar blocks ke 8 rupaye kho jaate hain. **Seekh: jab kisi block ko beech ke point se do "pahunch" se batao, to likho unme se kaunsi beech ke point ko ginti hai, aur lambai ek element wale block par jaancho.**

**Galat raasta 4: rows ko loop me jodna.** Formula `sum for x = 1 .. min(a, W) of min(b, W − x + 1)` sahi hai, aur ise loop se nikaalna lubhaata hai. Par girte daamon wali line par dish `i` ka `a = i` hai (left ki har dish mehngi hai), to loop dish `i` ke liye `min(i, W)` baar chalta hai, aur bade `W` par kul `n · W` baar. Hum phir `O(n · W)` par hain. **Seekh: contribution tareeka tabhi tez hai jab har contribution `O(1)` ho. Jab ginti kisi saral series ka jod ho, uska closed form dhoondho.**

Pseudocode:

```text
L = previous position with price <= a[i]  (stack, pop while top > a[i]), else 0
R = next position with price < a[i]       (stack, pop while top >= a[i]), else n + 1
total = 0
for i = 1 .. n:
    a = i - L[i];  b = R[i] - i
    A = min(a, W)
    c = clamp(W - b + 1, 0, A)
    lo = W - A + 1;  hi = W - c
    ways = c * b + (hi >= lo ? hi(hi+1)/2 - (lo-1)lo/2 : 0)
    total += ways * price[i]
return total
```

Dono stack walks `O(n)` hain (har position ek baar push aur zyada se zyada ek baar pop hoti hai), aur aakhri loop har dish par `O(1)` hai. To poora tareeka **`O(n)`** hai.

Jis par hum tike hain use bhi theek se kehte hain, aur saabit karte hain.

**Daava 1: har combo ka theek ek maalik hai.** Ek combo `l..r` lo aur maano `i` usme minimum daam `m` wali sabse left position hai. `l..i − 1` ki har dish `m` se mehngi hai (woh minimum nahi hai, warna aur left hoti), to `i` ke left me `≤ m` daam wali sabse paas ki dish `l` se pehle hai: `L[i] < l`. `i + 1..r` ki har dish kam se kam `m` ki hai, to right me `< m` daam wali sabse paas ki dish `r` ke baad hai: `R[i] > r`. To `i` block ki maalik hai. Block ki koi aur dish `j` iski maalik nahi. Agar `a[j] > m`, to `i` block ke andar ek sasti dish hai: agar `i` `j` ke right me hai, to `R[j] ≤ i ≤ r`; agar `i` left me hai, to `L[j] ≥ i ≥ l`. Dono tarah block `j` ki ek seema paar karta hai. Agar `a[j] = m`, to `j > i`, kyunki `i` sabse left sabse sasti dish hai; to `i` `j` ke left me `≤ a[j]` daam ke saath hai, aur `L[j] ≥ i ≥ l`: phir block `j` ki left seema paar karta hai. To maalik ek hi hai.

**Daava 2: `ways(a, b, W)` theek `i` ke combos ginta hai.** `i` ke blocks aur `1..a × 1..b` ke pairs `(x, y)` me ek-ek ka mel hai, aur `(x, y)` wale block me `x + y − 1` dishes hain. To `i` ke combos un pairs se milte hain jinme `x + y − 1 ≤ W`. Fixed `x` ke liye ye `y = 1..min(b, W − x + 1)` hain jab woh seema kam se kam 1 ho, yaani jab `x ≤ W`. `x = 1..min(a, W)` par jodna aur upar jaise `c` par baantna closed form deta hai. Dono hisse examples par jaanche gaye.

Dono daavon ke saath, `i` par `ways · price` ka jod har combo ka deal price theek ek baar jodta hai. To tareeka sahi hai.

**Ginne ka doosra tareeka, pehle ko jaanchne ke liye.** Maalik ki jagah lambai se gino. Har lambai `k` ke liye, 1 se `W` tak, lambai `k` ke har block ka minimum jodo. Pehle sample par:

```text
length k   blocks                          sum of minimums
1          4, 2, 5, 2, 3, 6                22
2          4 2, 2 5, 5 2, 2 3, 3 6         11
3          4 2 5, 2 5 2, 5 2 3, 2 3 6      8
total                                      41
```

Wahi 41. Record ke liye, lambai 4, 5 aur 6 `6`, `4` aur `2` jodtin: galat raasta 1 ke 12 rupaye. Ye "lambai se" nazariya theek dheema tareeka hai, par chhote cases haath se jaanchne ka achha tareeka hai, aur problem ko doosri roshni me dikhata hai: ye `W` tak har window size ke sliding-window minimums ka jod hai.

**Formula dekhne ka teesra tareeka: lambe blocks ghataao.** Chhote blocks ginne ki jagah, saare `a · b` blocks gino aur lambe ghataao, jinme `x + y − 1 > W`. Lambe blocks grid ke **neeche right** kone me seedhi banaate hain. Dono nazariye wahi number dete hain; code me hum pehla lete hain kyunki usme do bade numbers ka ghataana kabhi nahi chahiye, par 64-bit integers ke saath dono theek hain.

Closed form me `min` aur `max` ke kram par dhyaan kyun chahiye? Kyunki `W − b + 1` negative ho sakta hai (right me bahut lambi pahunch wali dish, `b > W`) aur `A` se bada ho sakta hai (aisi dish jiska poora grid chhota hai). Use `0..A` me baandhna dono cases ek line me sambhaalta hai. Neeche ki seema bhoolne par poori rows ki ginti negative aati; upar ki seema bhoolne par aisi rows gini jaatin jo hain hi nahi.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya left stack tab tak pop karta hai jab tak top ka daam `>` ho (taaki barabar dish ruke aur `L` bane)? Haan.
- Kya right stack tab tak pop karta hai jab tak top ka daam `≥` ho (taaki barabar dish pop ho aur `R` strictly sasti dish ho)? Haan.
- Kya `c` `0..A` me bandha hai, aur kya `hi < lo` par doosra hissa 0 hai? Haan.
- Kya `ways`, `ways · price` aur total 64-bit hain? Haan. Akela `ways` lagbhag `2.5 · 10^9` tak ja sakta hai (`a = b = 5 · 10^4` aur `W = n` wali dish), 32 bits ke paar, aur `ways · price` lagbhag `2.5 · 10^15`.
- Kya `W = 1` daamon ka jod deta hai? Haan, har dish ke liye `ways = 1`.

Code me positions 0-based hain, to "koi seema nahi" left par `−1` aur right par `n` hai, aur `a = i − left[i]`, `b = right[i] − i` theek pehle jaise. Ginti ko hum alag function `pairs_within(a, b, W)` (Java, C++ aur JavaScript me `pairsWithin`) me rakhte hain, jisse use upar ke chhote grids par jaanchna aasan hai. C, C++ aur Java me iske arguments 64-bit (`long long` ya `long`) hain, to `c * b` aur `hi * (hi + 1)` 64 bits me bante hain, bhale hi positions `int` hon. JavaScript me har value `2^53` se neeche rehti hai, to saade numbers exact hain.

Code se pehle aakhri jaanch: `pairs_within` me `hi * (hi + 1)` `hi ≤ W ≤ 10^5` ke saath zyada se zyada lagbhag `10^10` hai. C ya Java me `int` arguments ke saath woh guna chupchaap overflow hota. Ye us tarah ka bug hai jo har chhota test pass karta hai aur sirf bade tests par fail hota hai, isliye types par doosri nazar daalna faayde ka hai.

[[code-tabs]]

Code chhota hai. Sochna "combo ka maalik kaun", "block ko uski do pahunch se batao" aur "khaane seedhi banaate hain, to ginti ek series hai" me tha.

> **Note:** Function `pairs_within` daamon ya stacks ke baare me kuch nahi jaanta. Ye ek shuddh ginti ka sawaal hal karta hai: `a × b` dabbe me kitne pairs `(x, y)` line `x + y − 1 = W` ke neeche hain. Hal ko aise baantna ki ek hissa shuddh ginti ho, us hisse ko akele brute force se jaanchna aasan bana deta hai.

## Jaancho aur seekho

Pehle sample par code ko chalte dekhte hain: har dish ke liye uske combos ki ginti aur chalta total.

[[visual:short-combo-dry-run]]

### Time complexity kya hai?

Har stack walk har position ek baar push aur zyada se zyada ek baar pop karta hai; aakhri loop har dish par constant kaam karta hai. Time complexity **`O(n)`** hai, `n = 10^5` par lagbhag `5 · 10^5` saral kadam, `W` jo bhi ho.

```text
method                         n = W = 10^5
walk from every first dish     about 5 * 10^9 steps
sliding window per length      about 5 * 10^9 steps
stacks + loop over rows        up to about 5 * 10^9 steps (falling prices)
stacks + closed form           about 5 * 10^5 steps
```

Paanchon references sabse bade tests asli kaam ke kuch milliseconds me khatam karte hain; zyada samay input padhne me jaata hai.

### Space complexity kya hai?

Do seema arrays aur stack ke liye `O(n)`.

### Dilchasp observations

- `W = n` par problem theek lesson ka subarray minimums ka jod hai. `W = 1` par ye daamon ka jod hai. Beech ka har `W` dono ke beech aata hai, aur formula `ways = 1` se `ways = a · b` tak aaraam se badalta hai.
- Stacks `W` par bilkul nirbhar nahi. Sirf aakhri loop `W` dekhta hai. Agar wahi line kai alag seemaon ke saath poochhi jaaye, to seemayein ek baar nikaal kar dobara use ho sakti hain.
- `(x, y)` pairs ka grid ek aam auzaar hai. "`i` ke kitne blocks apni lambai par koi shart poori karte hain" jaisa har sawaal "`a × b` dabbe ke kitne khaane `x + y` par koi shart poori karte hain" ban jaata hai. Theek lambai `W`, kam se kam lambai `W`, ya ek range me lambai, sab ek ya do seedhiyan hain.
- Wahi tareeka minimum ki jagah **maximum** ke liye chalta hai: dono stacks me comparisons ulat do. Ginti wala function bilkul nahi badalta.
- Jawab daamon me linear hai: har daam dugna karo to jawab dugna. Par ye is chapter ki kuch aur problems ki gintiyon ki tarah **sirf** daamon ke kram par nirbhar **nahi**: daam khud jode jaate hain.
- Barabari ka niyam maalik badalta hai par total kabhi nahi. Strict taraf right ki jagah left par ho, to do barabar sabse sasti dishes wale block ki maalik **sabse right** wali hoti hai; har `ways` badalta hai, par unka weighted jod wahi rehta hai.
- Sabse bada akela `ways` us dish ka hai jo baaki sab se sasti ho aur line ke beech me khadi ho, ek ghaati ke tal par. `W = n = 10^5` ke saath aisi dish akele lagbhag `2.5 · 10^9` combos ki maalik hai, 32-bit counter ki kshamata se zyada.
- Daamon ke bina sirf `ways` ka jod combos ki ginti hai, `n + (n − 1) + ... + (n − W + 1)`. Woh jod jaanchna maalik ke niyam ka jhatpat test hai.

### Aam galtiyan

- `W` bhoolkar `(i − L) · (R − i)` lena: pehle sample par 41 ki jagah 53.
- Dono stacks me barabar daam pop karna: barabar minimums wale blocks do baar gine jaate hain, doosre sample par 35 ki jagah 50.
- Kisi bhi stack me barabar daam pop na karna: aise blocks koi nahi ginta.
- `x + y − 1 ≤ W` ki jagah `x + y ≤ W`: theek `W` dishes ke saare blocks chhoot jaate hain, aur `W = 1` 0 deta hai.
- `W − b + 1` ko `0..A` me na baandhna: poori rows ki negative ya asambhav ginti.
- Ginti function me, ya `ways · price` me, 32-bit hisaab: chhote tests par sahi, bade par galat.
- Grid ki rows loop se jodna: sahi, par girte daamon par `O(n · W)`.

Kitna pakka ho sakte hain? Brute force ke khilaaf **stress test**: 12 tak dishes ki hazaaron random lines, daam 1 se 3 (bahut barabari) aur 1 se `n` tak har `W`. Upar ke saare galat idea kuch lines me fail ho jaate hain. Function `pairs_within` ko akele, 15 tak ke saare `a, b, W` ke liye `x` aur `y` par double loop ke khilaaf jaancha ja sakta hai.

Bade tests kaise bane hain? `10^5` dishes ki lines jinme daam sirf 1 se 3 aur `W = 90000`, to barabari har jagah hai aur har dish se chalna dheema hai; badhti aur girti lines `W` `n` ke paas ke saath, jahan lagbhag har grid ki ek taraf 1 hai aur doosri jitni lambi ho sake; `10^5` barabar daam, jahan jawab sabse bada hai; ek bahut sasti dish ke aas-paas mehngi dishes, jo tirchhi deewar se kate bahut bade grid ki maalik hai; aur beech ke size ke `W` ke saath barabar daamon ke runs.

> **Note:** Seekhne ke vigyan se: is problem ke baad khud ko ek vaakya me samjhaao ki formula ke do hisse kyun hain. "Rows tab tak poori hain jab tak lambai ki seema unhe na kaate, aur uske baad har row ek chhoti" aisa vaakya hai. Agar keh sako, to usse `pairs_within` dobara bana sakte ho.

### Hamare tests kaunse edge cases jaanchte hain

Ek dish, `W = 1` aur `W = 2` ke saath do dishes, har jagah sabse bada daam, `10^5` dishes par `W = 1`, `W = n` (koi asli seema nahi), badhti aur girti lines, chhoti seema ke saath saare barabar daam, door door sasti dishes, do ki doori par barabar sabse sasti dishes, kai barabar sasti dishes, dono taraf lambi pahunch wali sasti dish, `W = n` ke saath `10^5` barabar daam (sabse bada jawab), daam 1 se 3 aur bada `W` wali lines, aur aisi lines jahan har dish se chalna samay se bahar jaata hai.

### Interview follow-ups

- "Sirf **theek** `W` dishes ke combos." `x + y − 1 = W` wale pairs gino: grid ki ek tirchhi line. `x = 1..min(a, W)` ke liye `y = W − x + 1` `1..b` me hona chahiye, to ginti `max(1, W − b + 1)..min(a, W)` me `x` ki ginti hai.
- "**Kam se kam** `W` dishes ke combos." Ye `a · b` minus `x + y − 1 ≤ W − 1` wale pairs hai, jo hamara function `W − 1` ke saath hai.
- "`W1` se `W2` dishes ke beech ke combos." `ways(a, b, W2) − ways(a, b, W1 − 1)`. Ek function lambai ka har sawaal hal karta hai.
- "Har chhote combo ke **maximum** daam ka jod." Stacks me dono comparisons ulat do; `pairs_within` jaisa hai rakho. Chhote combos par (maximum − minimum) ka jod dono jawabon ka farak hai.
- "Daam `10^9` tak, `n` `10^6` tak, aur jawab modulo `10^9 + 7`." Ab `ways` `2.5 · 10^11` tak ja sakta hai aur `ways · price` 64 bits paar kar dega. `ways` ko 64 bits me exact nikaalo (woh ab bhi fit hota hai), use modulo `10^9 + 7` karo, aur tabhi daam se guna karo.
- "Har query alag `W` deti hai." Seemayein ek baar nikaalo. Tab har query `O(n)` hai. Aur tez jaane ke liye dishes ko `a` aur `b` se group karo aur pehle se nikaalo ki har group ki ginti `W` ke saath kaise badalti hai; ye kaafi mushkil abhyaas hai.
- "Seema ki jagah wazan: `k` dishes ka combo `f(k)` baar ginta hai." Tab ginti "khaanon par `f(x + y − 1)` ka jod" ban jaati hai, jisme tirchhi lines ke saath `f` ke prefix sums chahiye. Grid nazariya ab bhi batata hai kya jodna hai.

**Reflection naye idea ko purane se jodta hai: lesson ne har block ko uski sabse left sabse sasti dish ko diya aur do chaudaiyan guna kin; yahan lambai ki seema us `a × b` rectangle ka ek kona kaat deti hai, aur bache khaanon ko ginna, ek seedhi, ek chhoti arithmetic series hai jo poore tareeke ko `O(n)` rakhti hai.**
