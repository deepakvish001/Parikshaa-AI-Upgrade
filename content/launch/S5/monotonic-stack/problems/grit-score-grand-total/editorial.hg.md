## Samasya

**Rozana ki dooriyan `a[1..n]` di hain; stretch `l..r` ka grit uski sabse chhoti value guna uska jod hai. Saare `n(n + 1) / 2` stretches ka grit jodo aur total modulo `1000000007` print karo. `n` `10^5` tak ho sakta hai.**

```text
Input              Output
5                  125
3 1 4 2 2
```

Din 2 (1 km) se guzarne wale 8 stretches ka grit unke jod ke barabar hai, kul 56. Baaki 7 stretches 69 jodte hain. Total 125 hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Saare subarrays par jod" wali problem me poochho "kitne subarrays hain?", "barabari par kya hota hai?" aur "modulus kyun hai?". Pehla dheema tareeka khaarij karta hai, doosra do tulnaayein tay karta hai, aur teesra chetaata hai ki exact jawab kisi built-in integer ke liye bahut bada hai.

Statement ko uske **key hisson** me todte hain:

- Stretch ek **lagaatar** block `l..r` hai, akele din bhi. Aise `n(n + 1) / 2` hain.
- **grit = min · sum**: stretch ki sabse chhoti value guna uski saari values ka jod.
- Hum **har** stretch ka grit jodte hain. Kuch chuna nahi jaata; sab gina jaata hai.
- **Barabari:** `2 2` me dono din sabse chhote hain; stretch ka phir bhi ek hi grit score hai, `2 · 4 = 8`.
- Jawab **modulo `1000000007`** print hota hai.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def total_grit(a):
    # a: kilometres per day
    # return: sum over all l <= r of min(a[l..r]) * sum(a[l..r]), modulo 1000000007
    ...
```

Andar kya hoga abhi nahi pata. Par `10^5` dinon me lagbhag `5 · 10^9` stretches hain, to unhe ek-ek dekh nahi sakte. Hamein unhe **groups me** jodna hoga, aur lesson ne subarrays ko group karne ka ek tareeka pehle hi dikhaya: unke minimum se.

### Input ke baare me sawaal

- Kitne din? **1 se `10^5` tak.** Ek din bhi valid log hai, ek stretch ke saath.
- Dooriyan kya hain? **1 se `10^6` tak ke integers.** Zero nahi, negative nahi.
- Kya dooriyan dohra sakti hain? **Haan**, aur tab stretch ke kai sabse chhote din ho sakte hain. Hamein aisa niyam chahiye ki har stretch ek baar gine.
- Kya log sorted hai? **Nahi.** Ye badh sakta hai, gir sakta hai, ya kood sakta hai, aur har din ki borders isi shakal par nirbhar hain.
- Kya ek din baaki sab se bahut chhota ho sakta hai? **Haan**, aur tab woh din bahut saare stretches ka maalik hai: beech me ho to lagbhag `n^2 / 4`. Akele uske hisse ko dhyan se arithmetic chahiye.

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Kya values dohra sakti hain?" tay karta hai ki do barabar minimums wala stretch ek baar juda ya do baar. Farak sirf dohraav wale inputs par dikhta hai, isliye hamare tests unse bhare hain.

### Tareeke ke baare me sawaal

- Kya saare stretches ek-ek karke jod sakte hain? **Sahi hai, par lagbhag `5 · 10^9`.** Bahut dheema.
- Kya ye lesson ka "subarray minimums ka jod" hai? **Lagbhag.** Wahan har stretch `min` jodta tha; yahan `min · sum` jodta hai. Minimum se grouping ab bhi chalti hai, par har group ko ab apne stretches ke **jodon ka jod** chahiye. Yahi naya hissa hai.
- Kya koi auzaar hai jo "kai jodon ka jod" jaldi de? **Haan**: prefix sums ke prefix sums. Ise kadam-kadam banayenge.
- Kya hamein har din ki borders chahiye, ya kuch ki? **Har din ki.** Har din kam se kam ek stretch (khud) ka maalik hai, to har din yogdaan deta hai, sabse bada bhi.

### Kaam ke kram ke baare me sawaal

- Kya stretches ko kisi kram ki zaroorat hai? **Nahi**, hum sirf jodte hain. Yahi aazaadi unhe maalik ke hisaab se group karne deti hai.
- Kya har group ki borders sabse pehle nikaal sakte hain? **Haan**, do stack walks se, har end se ek, aur phir aakhri loop me sab jod do.

### Output ke baare me sawaal

- Exact jawab kitna bada? Saare `10^5` dinon ka ek stretch, har din `10^6` km, grit `10^6 · 10^11 = 10^17` rakhta hai, aur `5 · 10^9` stretches hain: lagbhag `10^26` ya zyada. Koi built-in integer ise nahi rakhta, isliye hum modulo `1000000007` remainder print karte hain.
- Hamare arithmetic ke liye iska matlab? Har rakha number `1000000007` se neeche rakha jaata hai. Aise do numbers ka product lagbhag `10^18` se neeche hai, jo signed 64-bit integer me aata hai (lagbhag `9.2 · 10^18` tak). To: **har** guna aur jod ke baad reduce karo.
- Kya jawab 0 ho sakta hai? Sirf sanyog se, remainder ki tarah. Exact total hamesha positive hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 7
only stretch: 7 * 7 = 49
answer 49
```

**Kyun ye example?** Sabse chhota input. Akela din aisa stretch hai jiska minimum aur jod ek hi number hai.

```text
a = 3 5
stretches: 3 -> 9, 5 -> 25, 3 5 -> 3 * 8 = 24
answer 58
```

**Kyun ye example?** Do din, teen stretches. Jodi ka maalik chhota din, 3, hai, jo jodi ke jod 8 se guna hota hai.

```text
a = 2 2 2
stretches: 2, 2, 2 -> 4 each (sum of grit 12); 2 2, 2 2 -> 8 each (16); 2 2 2 -> 12
answer 12 + 16 + 12 = 40
```

**Kyun ye example?** Ye doosra sample hai. Har stretch me minimum ke liye barabari hai. Jo tareeka har sabse chhote din ko stretch ka daawa karne de, woh in numbers ko dugna ya tigna kar deta hai.

```text
a = 3 1 4 2 2
answer 125
```

**Kyun ye example?** Ye pehla sample hai: ek bahut chhota din (1) jo kai stretches ka maalik hai, aur aakhir me do barabar din (2).

Pehle sample ko poora, maalik ke hisaab se group karke (sabse left sabse chhota din), dekhna madad karta hai:

```text
owner day 1 (3):  3                                          grit 3*3 = 9
owner day 2 (1):  3 1, 3 1 4, 3 1 4 2, 3 1 4 2 2,
                  1, 1 4, 1 4 2, 1 4 2 2                     sums 4+8+10+12+1+5+7+9 = 56, grit 1*56 = 56
owner day 3 (4):  4                                          grit 4*4 = 16
owner day 4 (2):  4 2, 4 2 2, 2, 2 2                         sums 6+8+2+4 = 20, grit 2*20 = 40
owner day 5 (2):  2                                          grit 2*2 = 4
total 9 + 56 + 16 + 40 + 4 = 125
```

15 me se har stretch theek ek baar aata hai. Har group ke andar minimum ek hi hai, to group ka grit hai "maalik ki value guna group ke jodon ka jod". Poora tareeka isi "jodon ke jod" ko tez nikaalne ke baare me hai.

Jo dikha use likh lete hain:

- Har stretch ka ek minimum hai, aur minimum uska ek din hai. To har stretch **ek din ko diya** ja sakta hai: uska maalik.
- Agar din `i` stretches ke ek set ka maalik hai, to sabka minimum ek hi `a[i]` hai. Unka grit milakar `a[i] · (sum of the sums of those stretches)` hai.
- Lesson ne bataya tha ki din kin stretches ka maalik hai: jo pichhle chhote din ke baad shuru aur agle chhote din se pehle khatam hote hain, barabari ke niyam ke saath.

### Brute force

Saare starts `l` chalo, aur har ek ke liye saare ends `r`, chalta minimum aur chalta jod rakh kar:

```python
def total_grit(a):
    total = 0
    for l in range(len(a)):
        low, s = a[l], 0
        for r in range(l, len(a)):
            low = min(low, a[r])
            s += a[r]
            total += low * s
    return total % 1000000007
```

Ye **`O(n^2)`** hai, `n = 10^5` par lagbhag `5 · 10^9` kadam: bahut dheema. Python me exact bade integers ise chhote inputs ke liye ekdum sahi checker banate hain; C++ me isi loop ko andar modulus chahiye, aur anti tests par ye phir bhi bahut dheema hai.

Isse tez kya ho sakta hai? Lesson ki contribution technique: har stretch ko ek maalik do, har maalik ke liye `O(1)` me gino, aur maalikon ki borders stack se `O(n)` me dhoondho. Sawaal ye hai ki "har maalik `O(1)` me" kaise karein jab har stretch sirf ginti nahi, apna **jod** laata hai.

Aam dabbe dekhte hain:

- Sorting ke saath `O(n log n)`: stretches lagaatar dinon ke blocks hain, aur sorting unhe tod deti hai. Dinon ko value se sort karna kuch aur tareekon me kaam aata hai (chhote se bade din jodte hue blocks milana), par yahan zaroori nahi.
- **Prefix sums** ke saath `O(n)`: ye ek stretch ke jod ko ek ghataav banate hain. Isse andar ka "chalta jod" hat jaata hai, par stretches abhi bhi `n^2 / 2` hain.
- **Stack** ke saath `O(n)`: ye har din ke liye stretches ka woh block dhoondhta hai jiska woh minimum ki tarah maalik hai. Agar us poore block ke jod bhi `O(1)` me jod sakein, to tareeka linear hai.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. "Ek maalik ke saare stretches ka minimum ek hai" chaabi hai: ye `a[i]` ko ek bade jod se bahar nikalne deta hai, to jo bacha woh stretch jodon ka jod hai, jiska minimums se ab koi lena-dena nahi.

### Optimal

**Kadam 1: maalik, barabari ke niyam ke saath.** Har stretch ko uske **sabse left** sabse chhote din ko do. Din `i` ke `l..r` ka sabse left minimum hone ke liye:

- `l..i − 1` ka har din `a[i]` se **strictly bada** hona chahiye;
- `i + 1..r` ka har din **kam se kam** `a[i]` hona chahiye.

To

- `L` = pichhla index jisme `a[L] ≤ a[i]` (ya `−1`),
- `R` = agla index jisme `a[R] < a[i]` (ya `n`),

ke saath din `i` theek un stretches ka maalik hai jinme `L < l ≤ i ≤ r < R`. Ek taraf barabar values par rukti hai aur doosri nahi, to har stretch ka theek ek maalik hai. Dono borders lesson ke stacks se aati hain: `L` left se chal kar `a[top] > a[i]` tak pop karke; `R` right se chal kar `a[top] ≥ a[i]` tak pop karke.

**Theek** ek baar kyun? Koi bhi stretch lo aur maan lo `i` uske minimum ki sabse left position hai. Stretch me `i` se pehle ke din strictly bade hain (warna `i` sabse left nahi hota), to stretch `L` ke baad shuru hota hai; `i` ke baad ke din kam se kam `a[i]` hain, to ye `R` se pehle khatam hota hai. To din `i` iska maalik hai. Kya koi aur din `j` bhi maalik ho sakta hai? Agar `a[j]` minimum nahi, to stretch ka koi chhota din `j` ki borders ke andar hoga, jo namumkin hai: borders pehle chhote din par rukti hain. Agar `a[j]` minimum hai par `j`, `i` ke right me hai, to `i` stretch ke andar `j` ke left me hai, `a[i] ≤ a[j]` ke saath, to `L(j) ≥ i`, aur stretch `j` ki left border paar karta hai. To maalik ek hi hai.

Ye rahe pehle sample `3 1 4 2 2` par dono walks. Stacks neeche se upar `index(value)` ki tarah likhe hain:

```text
left walk, pop while a[top] > a[i]           right walk, pop while a[top] >= a[i]
i  pops        stack after      L            i  pops        stack after      R
0  -           0(3)             -1           4  -           4(2)             5
1  0           1(1)             -1           3  4           3(2)             5
2  -           1(1) 2(4)        1            2  -           3(2) 2(4)        3
3  2           1(1) 3(2)        1            1  2, 3        1(1)             5
4  -           1(1) 3(2) 4(2)   3            0  -           1(1) 0(3)        1
```

Left walk me din 4 (value 2) din 3 (bhi 2) ko pop **nahi** karta, kyunki `2 > 2` jhooth hai, to `L = 3`: barabar din use rokta hai. Right walk me din 3 din 4 ko pop **karta** hai, kyunki `2 ≥ 2` sach hai, to `R = 5`: barabar din paar ho jaata hai. Yahi barabari ka niyam hai, stack me dikhta hua.

Left walk pop hue din `j` (jisme `a[j] > a[i]`) ko kyun bhool sakta hai? Baad ka din `k` `≤ a[k]` value wala pichhla din dhoondhta hai. Agar `a[j] ≤ a[k]`, to `a[i] < a[j] ≤ a[k]` bhi, aur `i`, `k` ke zyada paas hai. To `j` ki phir kabhi zaroorat nahi. Yahi tark right walk ke liye chalta hai.

**Kadam 2 ki pehli koshish.** Hum jaante hain din `i` un stretches `l..r` ka maalik hai jinme `l` `L + 1..i` me aur `r` `i..R − 1` me hai. Prefix sums ke saath har stretch ka jod ek ghataav hai. To uske saare `l` aur saare `r` par loop chala sakte the:

```python
S = 0
for l in range(L + 1, i + 1):
    for r in range(i, R):
        S += P[r + 1] - P[l]
```

Din `i` ke liye ye `(i − L) · (R − i)` kadam hain, uske stretches ki ginti. Saare dinon par ye phir `n(n + 1) / 2` kadam hain: humne brute force ko bas dobara group kiya. Ek chatur version double loop ko do single loops me todta hai (jaise neeche) aur har din `(i − L) + (R − i)` leta hai. Ye chhota lagta hai, par badhte log par har din ka `R = n` hai, to akele right loops lagbhag `n^2 / 2` kadam lete hain. Phir bhi bahut dheema. Hamein har group ka jod `O(1)` me chahiye, aur yahi prefix sums ki doosri parat deti hai.

**Kadam 2: jodon ka jod.** Din `i` jodta hai

```text
a[i] * S(i),   where S(i) = sum over l in (L, i] and r in [i, R) of sum(a[l..r])
```

Prefix sums `P[k] = a[0] + ... + a[k − 1]` ke saath stretch ka jod `sum(a[l..r]) = P[r + 1] − P[l]` hai. To

```text
S(i) = sum over l, r of (P[r + 1] - P[l])
     = (number of l) * (sum over r of P[r + 1])  -  (number of r) * (sum over l of P[l])
     = (i - L) * (P[i+1] + ... + P[R])  -  (R - i) * (P[L+1] + ... + P[i])
```

Dono andar ke jod **lagaatar prefix sums ke jod** hain. Doosri parat banao: `Q[k] = P[0] + P[1] + ... + P[k − 1]`, `P` ke prefix sums. Tab

```text
P[i+1] + ... + P[R] = Q[R + 1] - Q[i + 1]
P[L+1] + ... + P[i] = Q[i + 1] - Q[L + 1]
```

aur

```text
S(i) = (i - L) * (Q[R + 1] - Q[i + 1])  -  (R - i) * (Q[i + 1] - Q[L + 1])
answer = sum over i of a[i] * S(i)
```

`P`, `Q`, `L` aur `R` banane ke `O(n)` kaam ke baad har din par sab kuch `O(1)` hai.

Modulus aane se pehle ye dekhna layak hai ki `S(i)` ke dono hisse exact, non-negative numbers hain. `Q[R + 1] − Q[i + 1]` `R − i` prefix sums ka jod hai, har ek kam se kam `P[i + 1] > 0`; `Q[i + 1] − Q[L + 1]` `i − L` prefix sums ka jod hai. Aur `S(i)` khud stretch jodon ka jod hai, to positive hai. Formula ka ghataav do bade positive numbers ka asli ghataav hai jiska antar positive hai. Sirf modulo `M` reduce karne ke baad tukde negative dikh sakte hain; ye remainders ka gun hai, numbers ka nahi.

Double sum todna allowed kyun hai? `sum over l, r of P[r + 1]` `l` par nirbhar nahi, to ye "`r` par jod, har `l` ke liye ek baar dohraaya" hai: `(i − L)` copies. Waise hi `sum over l, r of P[l]` "`l` par jod, har `r` ke liye ek baar dohraaya" hai: `(R − i)` copies. Ye distributive niyam hai, pairs `(l, r)` ke ek rectangle par lagaaya.

Pehle sample, `a = 3 1 4 2 2` (0-based din), par jaanchte hain:

```text
k      0  1  2  3  4   5
P[k]   0  3  4  8  10  12
Q[k]   0  0  3  7  15  25   (Q[6] = 37)

i  a[i]  L   R   (i-L)*(Q[R+1]-Q[i+1])   (R-i)*(Q[i+1]-Q[L+1])   S(i)   a[i]*S(i)
0  3     -1  1   1*(Q[2]-Q[1]) = 3       1*(Q[1]-Q[0]) = 0       3      9
1  1     -1  5   2*(Q[6]-Q[2]) = 68      4*(Q[2]-Q[0]) = 12      56     56
2  4     1   3   1*(Q[4]-Q[3]) = 8       1*(Q[3]-Q[2]) = 4       4      16
3  2     1   5   2*(Q[6]-Q[4]) = 44      2*(Q[4]-Q[2]) = 24      20     40
4  2     3   5   1*(Q[6]-Q[5]) = 12      1*(Q[5]-Q[4]) = 10      2      4
answer 9 + 56 + 16 + 40 + 4 = 125
```

Har row haath se jaanchi ja sakti hai. Din 1 (value 1) apne aar-paar ke saare 8 stretches ka maalik hai, aur unke jod `4, 8, 10, 12, 1, 5, 7, 9` hain, jo milakar 56 hain. Din 3 (value 2) stretches `4 2`, `4 2 2`, `2` aur `2 2` ka maalik hai (jod 6, 8, 2, 4: kul 20). Din 4 (doosra 2) sirf khud ka maalik hai, kyunki barabar din 3 use left me rokta hai: jod 2. Barabari ke niyam ne stretch `2 2` sirf left wale 2 ko diya.

Doosra sample, `2 2 2`, barabari ke niyam ko saara kaam karta dikhata hai:

```text
k      0  1  2  3
P[k]   0  2  4  6
Q[k]   0  0  2  6    (Q[4] = 12)

i  L   R   (i-L)*(Q[R+1]-Q[i+1])   (R-i)*(Q[i+1]-Q[L+1])   S(i)   a[i]*S(i)
0  -1  3   1*(12-0) = 12           3*(0-0)  = 0            12     24
1  0   3   1*(12-2) = 10           2*(2-0)  = 4            6      12
2  1   3   1*(12-6) = 6            1*(6-2)  = 4            2      4
answer 24 + 12 + 4 = 40
```

Din 0 din 0 se shuru hone wale har stretch ka maalik hai (jod 2, 4, 6: kul 12), din 1 din 1 se shuru hone wale har stretch ka (2 + 4 = 6), aur din 2 sirf khud ka (2). Har stretch ka maalik uska pehla din hai, uske barabar minimums me sabse left.

**Sabse left** minimum kyun, sabse right kyun nahi? Koi gehri wajah nahi: jo bhi niyam barabar dinon me se theek ek chune, chalta hai. Sabse left matlab "left par strict, right par non-strict"; sabse right iska ulta hota. Zaroori ye hai ki ek niyam chuno aur dono walks par ek jaisa lagao. Milana, jaise ek walk par "sabse left" aur doosre par "sabse right", theek wahi tareeka hai jisse stretches do baar gine jaate hain ya kho jaate hain.

> **Note:** Pairs `(l, r)` ke rectangle par aisi cheez ka jod jo "`r` ka ek hissa minus `l` ka ek hissa" me toote, hamesha "ginti guna ek jod, minus ginti guna ek jod" ban jaata hai. Prefix sums ke prefix sums phir har jod ko ek ghataav banate hain. Ye pattern yaad rakho; ye tab aata hai jab contribution count gintiyon ki jagah values le jaata hai.

Dhyan do formula kya kabhi nahi karta: `L` aur `R` ke beech ki values ko ek-ek nahi dekhta. Use har din ke paanch numbers chahiye, `a[i]`, `L`, `R` aur `Q` ki do-teen entries. Isiliye tareeka linear hai: stacks borders dhoondhte hain, aur `Q` unke beech ka sab samet-ta hai.

**Kadam 3: modulus.** Exact total bahut bada hai, to sab kuch modulo `M = 1000000007` rakhte hain. Hum `P[k] mod M` aur `Q[k] mod M` rakhte hain. Tab:

- `Q[R + 1] − Q[i + 1]` jaise antar reduce ke baad **negative** ho sakte hain, bhale asli antar positive ho. Python me `%` hamesha `0..M − 1` me value deta hai, to `(x − y) % M` surakshit hai. C++, Java aur C me `%` left taraf ka sign rakhta hai: `(−5) % 7` `−5` hai, `2` nahi. To hum `(x − y + M) % M` likhte hain.
- Products: `(i − L)` `10^5` se neeche aur antar `M` se neeche, to unka product `10^14` se neeche; `a[i]` guna `M` se neeche ki value `10^15` se neeche. Dono 64 bits me aate hain; har ek ke baad reduce karte hain.
- JavaScript numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`. `10^9` ke paas ki do values ka product ise paar karta hai, isliye JavaScript reference arithmetic `BigInt` se karta hai.

Modulus kyun, aur yahi kyun? Exact total me lagbhag 26 digits hain, to har program ko bade integers chahiye hote, aur judge ko bade numbers milaane padte. Ek fixed number ke modulo remainder print karna output chhota rakhta hai aur lagbhag har galat program ko phir bhi pakadta hai: do alag galat totals ka remainder kam hi barabar hota hai. `1000000007` `10^9` ke theek upar ka prime hai, itna chhota ki do remainders ka product 64 bits me aaye, aur contests me aam chunaav. Remainders ke niyam hamein kisi bhi pal reduce karne dete hain: `(x + y) mod M` aur `(x · y) mod M` sirf `x mod M` aur `y mod M` par nirbhar hain. Ghataav bhi, jab tak nateeja wapas `0..M − 1` me laayein.

**Galat raasta 1: dono taraf strict.** Agar dono stack walks sirf strictly chhoti values par rukein, to stretch ka har sabse chhota din uska daawa karta hai. `2 2 2` me har din apne har stretch ka maalik hai, aur total 40 ki jagah 80 aata hai. **Seekh: har contribution count ko ek strict aur ek non-strict taraf chahiye, warna barabariyan do baar ginti hain (dono strict) ya kho jaati hain (dono non-strict).**

**Galat raasta 2: negative antar par `%`.** C++ me `(Q[R + 1] − Q[i + 1]) % M` negative ho sakta hai, aur tab `S(i)` aur total bhi negative ho sakte hain. Program negative number ya galat remainder print karta hai. Chhote tests aksar paas ho jaate hain, kyunki chhoti values ke saath reduce hue prefix sums kabhi `M` ke paar nahi ghoomte aur antar positive rehte hain. Sirf bade tests, jahan `Q` `M` ke kai baar paar ghoomta hai, ise khol dete hain. **Seekh: C++, Java aur C me modulo `M` ghataate waqt har baar jaan-boojh kar `(x − y + M) % M` pattern likho.**

**Galat raasta 3: "numbers aa jaate hain, aakhir me reduce karunga".** `P` 64 bits me aata hai (zyada se zyada `10^11`) aur `Q` bhi (zyada se zyada lagbhag `10^16`). Unhe exact rakh kar sirf aakhri jawab reduce karna lubhaata hai. Par `(i − L) · (Q[R + 1] − Q[i + 1])` `10^5 · 10^16 = 10^21` ho sakta hai, aur `a[i]` se guna chhah aur digits jodta hai: `9.2 · 10^18` se kahin paar. Products chupchaap ghoom jaate hain. **Seekh: jab jawab ek prime ke modulo maanga jaaye, har kadam par reduce karo, sirf aakhir me nahi; "abhi aata hai" ka matlab "agle guna ke baad aayega" nahi.**

**Galat raasta 4: doosri parat ek se khiski hui.** Pehli parat se "milane" ke liye `Q[k + 1] = Q[k] + P[k + 1]` likhna aasan hai. Tab `Q[k]` `P[0] + ... + P[k − 1]` ki jagah `P[1] + ... + P[k]` ban jaata hai, aur `Q` se padhi `P` ki har range ek position khisak jaati hai, to har share galat aata hai, aksar thoda sa. Pehla sample hi ise pakad leta hai. **Seekh: shabdon me likho ki `Q[k]` ka matlab kya hai ("`P` ki pehli `k` values ka jod") aur har index usi vaakya se nikaalo, pichhli line ki shakal se kabhi nahi.**

Pseudocode:

```text
P[0] = 0; P[k + 1] = (P[k] + a[k]) mod M
Q[0] = 0; Q[k + 1] = (Q[k] + P[k]) mod M          for k = 0..n
L = previous index with a <= a[i]   (stack from the left,  pop while a[top] >  a[i])
R = next index with a < a[i]        (stack from the right, pop while a[top] >= a[i])
total = 0
for i in 0 .. n - 1:
    plus  = (Q[R+1] - Q[i+1]) mod M
    minus = (Q[i+1] - Q[L+1]) mod M
    S     = ((i - L) * plus - (R - i) * minus) mod M
    total = (total + a[i] * S) mod M
return total
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `P` ki lambai `n + 1` aur `Q` ki `n + 2` hai? Haan: `R = n` ke saath `Q[R + 1]` `Q[n + 1]` padhta hai.
- Kya `k = 0..n` ke liye `Q[k + 1] = Q[k] + P[k]` hai (`P[k + 1]` nahi)? Haan: `Q[k]` `P[0..k − 1]` ka jod hai.
- Kya left walk `>` se aur right walk `>=` se pop karta hai? Haan: ek taraf barabar values par rukti hai, doosri unhe paar karti hai.
- Kya khaali stack ki borders `−1` aur `n` hain? Haan; tab poore prefix ke liye `Q[L + 1] = Q[0] = 0`.
- Kya C++, Java aur C me `%` se pehle har ghataav non-negative banaya gaya? Haan.
- Kya har product agle guna se pehle reduce hota hai? Haan.
- Kya guna se pehle `a[i]` khud `M` se neeche hai? Haan: `a[i] ≤ 10^6`, to `a[i] · S` `10^6 · M` se neeche hai, lagbhag `10^15`.

Sample ke din 1 par indices dobara jaanchte hain, `L = −1` aur `R = 5` ke saath. Left edges `l = 0, 1` (2) aur right edges `r = 1..4` (4) hain. `r = 1..4` ke liye `P[r + 1]` hai `P[2..5] = 4, 8, 10, 12`, jod 34, jo `Q[6] − Q[2] = 37 − 3` hai. `l = 0, 1` ke liye `P[l]` hai `P[0..1] = 0, 3`, jod 3, jo `Q[2] − Q[0]` hai. To `S = 2 · 34 − 4 · 3 = 56`. Upar ki table bhi yahi kehti hai.

JavaScript me reference `P` aur `Q` banate waqt har value ko ek baar `BigInt` me badalta hai, aur saara arithmetic `BigInt` me rakhta hai. Ye saade numbers se dheema hai, par `10^5` dinon ke liye farak nahi padta. JavaScript me ek expression me `BigInt` aur saade numbers milana error deta hai, jo kam se kam bug ko zor se dikhata hai.

Pehle sample ke aakhri din par ek aur index check, jo barabari wala hai. Din 4 (0-based, doosra 2) ka `L = 3` aur `R = 5` hai. Uske left edges sirf `l = 4` aur right edges sirf `r = 4` hain. `r = 4` ke liye `P[r + 1]` `P[5] = 12` hai, jo `Q[6] − Q[5] = 37 − 25` hai. `l = 4` ke liye `P[l]` `P[4] = 10` hai, jo `Q[5] − Q[4] = 25 − 15` hai. To `S = 1 · 12 − 1 · 10 = 2`, akele stretch `2` ka jod. Agar left walk barabar values pop karta, to `L` 1 hota aur ye din `4 2 2` aur `2 2` ka bhi daawa karta, jinka maalik din 3 pehle se hai. Woh do stretches do baar judte, aur total `2 · (8 + 4) = 24` zyada hota: galat program pehle sample par 125 ki jagah 149 print karta hai.

[[code-tabs]]

Code ke teen hisse hain: prefix sums, do stack walks, aur formula wala ek loop. Sochna maalik ke niyam me aur jodon ke jod ko do ghataavon me badalne me tha.

> **Note:** C++ aur Java me guna se pehle 64-bit type me cast karo: `(long long)(i − L) * plus`. `(i − L) * plus` likhna sirf isliye theek hai kyunki `plus` pehle se 64-bit hai; ek `int` guna ek `int` cast se pehle overflow ho jaata.

## Jaancho aur seekho

Pehle sample par aakhri loop ko chalta dekho: har din ki borders, uske stretches ke jodon ka jod, aur chalta total.

[[visual:grit-total-dry-run]]

### Time complexity kya hai?

`P` aur `Q` banana `O(n)` hai. Har stack walk har index ko zyada se zyada ek baar push aur pop karta hai: `O(n)`. Aakhri loop `O(n)` hai. Time complexity **`O(n)`** hai, `n = 10^5` par kuch laakh kadam.

```text
method                         n = 10^5
every stretch                  about 5 * 10^9 steps
owners + prefix of prefix      about 6 * 10^5 steps
```

Asal me paanchon languages limit ke kaafi andar khatam ho jaati hain. Python apna zyaadatar samay do stack walks aur aakhri loop me lagata hai, kuch laakh saade operations; JavaScript `BigInt` ki wajah se har operation me dheema hai, par `10^5` din phir bhi second ka chhota hissa lete hain. Brute force ko doosri taraf C++ me bhi `5 · 10^9` kadam chahiye, jo kai seconds hain.

### Space complexity kya hai?

`O(n)`: arrays `P`, `Q`, `L`, `R` aur stack.

### Dilchasp observations

- Lesson ka "subarray minimums ka jod" woh khaas case hai jahan har stretch ka jod 1 hai. Wahan har maalik `a[i] · (i − L) · (R − i)` jodta tha; yahan ginti `(i − L) · (R − i)` jodon ke jod me badh jaati hai. Borders aur barabari ka niyam bilkul wahi hain.
- Prefix sums ek stretch jod ko ek ghataav banate hain; prefix sums ke prefix sums kai stretch jodon ke jod ko ek ghataav banate hain. Har parat ek loop hataati hai. Teesri parat ek aur hataati, jo theek neeche ke "min · sum · length" follow-up ko chahiye: `Σ r · P[r + 1]` jaise jodon ka apna prefix array, usi ek pass me bana.
- Barabari ka niyam har stretch ko uske **sabse right** minimum ko bhi de sakta tha: strict taraf badal do. Jawab nahi badalta, sirf maalik badalte hain.
- Modulus ke saath total ko size se kabhi jaancha nahi ja sakta. Hamare check sirf chhote inputs par brute force aur haath ki gintiyan hain. Isiliye samples chhote aur poore hal kiye gaye hain.
- Shares `S(i)` khud dilchasp hain: `S(i)` hai "din `i` jin stretches par raaj karta hai unka total". Bahut bade `S(i)` par chhoti value wala din us bade din se zyada maayne rakh sakta hai jo sirf khud par raaj karta hai. Pehle sample me 1 km wala din 125 me se 56 deta hai.
- Jawab `n` terms ka jod hai, har din ka ek, aur har term hai "value guna uske raaj ke stretches ka total". Terms ek-ek print karna (modulus se pehle) dikhata hai kaunse din sabse zyada maayne rakhte hain; asli daud logs par aksar woh kuch kamzor din, har ek kai stretches par raaj karta.
- Tareeke ko `sum(a[l..r]) = P[r + 1] − P[l]` ka "`r` ka hissa" minus "`l` ka hissa" me tootna chahiye. Jo score is tarah na toote, jaise stretch ka XOR number ki tarah joda, woh double sum se do single sums wala kadam tod deta hai.

### Aam galtiyan

- Dono taraf strict: barabar minimums wale stretches do baar gine jaate hain (`2 2 2` 80 deta hai).
- Dono taraf non-strict: aise stretches kho jaate hain.
- C++, Java ya C me negative antar par `%`: bade tests par negative totals.
- `P` aur `Q` exact rakh kar sirf aakhir me reduce karna: products `2^63` paar.
- `Q` ko `P[k]` ki jagah `P[k + 1]` se banana: har jod ek prefix khisak jaata hai.
- `Q[R + 1]` ki jagah `Q[R]` padhna: aakhri right edge kho jaata hai.
- Ye bhoolna ki har din kam se kam akele khud wale stretch ka maalik hai: agar `L` ya `R` ek se galat hon aur koi din kisi ka maalik na rahe, to akele din wale stretches total se gaayab ho jaate hain.
- Har stretch jodna: sahi, par `O(n^2)`.

Kitna bharosa kar sakte hain? Brute force ke khilaaf **stress test**, jo exact Python integers use karta hai: 12 tak dinon ke hazaaron random arrays, values 1 se 3 (bahut barabariyan) aur 1 se `10^6` (bade jod, taaki reduce hue prefix sums modulus ke paar ghoomein). Barabari wala bug chhoti values par dikhta hai; negative `%` wala bug sirf badi values par. Dono tarah hamare tests me hain.

Bade tests har galti pakadne ke liye kaise bane hain? Barabari ke niyam ke liye `10^5` dinon par sirf 1 se 3 values; `10^6` km wale `10^5` din, taaki `Q` lagbhag `10^16` tak pahunche aur modulus ke kai hazaar baar paar ghoome, negative-`%` bug aur "aakhir me reduce" bug ke liye; badhte aur girte logs, jahan har din ki ek border door hai, dheeme loops ke liye; aur bade dinon ke beech ek chhota din, jo akela lagbhag `n^2 / 4` stretches ka maalik hai.

> **Note:** Seekhne ke vigyan se: padhne ke ek din baad `S(i)` ki do-line derivation bina dekhe yaad se likho. Agar double sum tootne par atko, to wahi kadam dobara padho. Dobara padhna nahi, yaad karna hi cheez ko tikata hai.

Formula ka doosra, alag check hai stretches ko unke **right end** se group karna. Har `r` ke liye, `r` par khatam hone wale stretches ke minimums `l` ke left jaane par girti seedhi banate hain, bilkul "yahan khatam hone wale minimums ka jod" wale idea jaisa; seedhi aur jod dono saath le jaana ek aur `O(n)` tareeka deta hai. Likhna lamba hai, par agar dono tareeke hazaaron random inputs par milein, to dono ke ek hi tarah galat hone ki sambhavna bahut chhoti hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek din, do din, do barabar din, sabse badi doori `10^6`, badhte aur girte logs, sab barabar, door-door barabar kam din, do bade dinon ke beech ek kam din, beech me barabar kam din, barabar kam dinon ke beech barabar bade din, dohraav wala mila-jula log, `10^6` km ke `10^5` din, barabar values ki lambi runs, ghaati, bade dinon me ek chhota din, aur aise inputs jahan har stretch jodne me time khatam ho jaata hai.

### Interview follow-ups

- "Min ki jagah max use karo." Tulnaayein ulti karo: maalik sabse left maximum hai, `L` `a ≥ a[i]` wala pichhla index, `R` `a > a[i]` wala agla. Jodon ka jod wahi formula hai.
- "Grit = min · lambai, min · sum ki jagah." Tab har stretch `a[i] · (r − l + 1)` jodta hai, aur pairs ke rectangle par jod phir "ginti guna jod minus ginti guna jod" hai, ab `Q` ki jagah saade index jodon ke saath.
- "Log ki kai ranges `x..y` ka jawab do." Har maalik ki borders `x` aur `y` par katni chahiye, jo har term badal deta hai; iske liye bahut bhaari auzaar chahiye. Ye dikhane ka achha sawaal ki aap jaante ho tareeka kahan rukta hai.
- "Exact jawab print karo, bina modulus." Bade integers (Python, Java `BigInteger`) ya jahan hon wahan 128-bit integers use karo; tareeka wahi hai, sirf arithmetic badalta hai.
- "Agar dooriyan 0 ho sakti hain?" Kuch nahi toot-ta: 0 wala din apne aas-paas ke har stretch ka maalik hai, left me agle 0 tak (barabari ka niyam), aur 0 grit jodta hai. Tareeke ko values par bas poora kram chahiye.
- "Minimum ki jagah stretch ki **sabse badi aur sabse chhoti** values ka jod use karo." Tab har stretch ka score ek minimum hissa aur ek maximum hissa me toot-ta hai, aur dono hisse usi tareeke se alag nikale ja sakte hain: ek ke liye minimum se maalik, doosre ke liye maximum se. Jod ki linearity hi todna allowed banati hai.
- "Total nahi, sabse bade grit wala stretch lautao." Ye alag sawaal hai, alag tareeke ke saath: har din ka best stretch uska sabse chauda hai, to dinon par `a[i] · (P[R] − P[L + 1])` ka max. Na modulus, na `Q`.
- "Stretches par min · sum · lambai ka jod." Ab double sum me `(r − l + 1) · (P[r + 1] − P[l])` jaise products hain, jo `l` aur `r` ko milate hain. Ye phir bhi `Σ P`, `Σ r · P[r + 1]` aur `Σ l · P[l]` jaise kuch jodon me toot-ta hai, har ek apne prefix array ke saath. "Double sum todo" idea kitna door jaata hai, iski achhi exercise.
- "Log har shaam ek din badhta hai; har din ke baad total print karo." Naya din `n` `n` naye stretches ka right end hai, aur purane maalikon ke blocks right me badh sakte hain. Right end se group karna, girte minimums aur chalte jodon ke stack ke saath, har naye din ko amortised `O(1)` me sambhaalta hai.
- "Gino kitne stretches ka grit kisi seema `X` se upar hai." Contribution tareeka values jodta hai; score ke size se stretches nahi ginta. Iske liye alag idea chahiye (jaise har maalik ke liye do pointers, ya binary search), aur interview me ye kehna ek sahi jawab hai.

**Reflection naye idea ko purane se jodta hai: lesson ne har subarray ko uske minimum ko de kar gina tha, aur yahan wahi maalik aur wahi barabari ka niyam ab bhi chalte hain, jabki prefix sums ke prefix sums har maalik ke stretches ke "saare jodon ka jod" ko do ghataavon me badal dete hain, to `5 · 10^9` stretches ek pass me jud jaate hain.**
