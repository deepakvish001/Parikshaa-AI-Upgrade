## Samasya

**Roll list ke kram me stamina points `s[1..n]` diye hain; lagaatar students `l..r` chuno. Squad ki strength uska sabse kam stamina guna uska total stamina hai. Sabse badi strength print karo. `n` `10^5` tak aur har `s[i]` `10^6` tak ho sakta hai.**

```text
Input              Output
7                  60
3 1 6 4 5 2 4
```

Squad `6 4 5` ka sabse kam stamina 4 aur total 15 hai, to strength `4 · 15 = 60`. Koi aur squad isse achha nahi karta.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Best subarray" wali problems me hamesha poochho "kya chuna hua hissa lagaatar hona chahiye?", "kya woh ek element ho sakta hai?" aur "jawab kitna bada ho sakta hai?". Pehle do tay karte hain ki hum kis par dhoondhte hain; aakhri har variable ka type tay karta hai.

Statement ko uske **key hisson** me todte hain:

- Squad roll list ka ek **lagaatar** block `l..r` hai. Beech ke kamzor student ko chhod nahi sakte.
- Squad **ek student** ka bhi ho sakta hai. Tab uski strength `s[i] · s[i]` hai.
- **strength = min · sum.** Do taaqatein ek doosre ke khilaaf kheenchti hain: students jodne se sum badhta hai, par minimum gir sakta hai.
- Hum ek number print karte hain, **sabse badi** strength.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def best_strength(s):
    # s: stamina points in roll-list order
    # return: the largest min(s[l..r]) * sum(s[l..r]) over all l <= r
    ...
```

Andar kya hoga abhi nahi pata. Par input, output aur size pata hai: `10^5` students, yaani lagbhag `5 · 10^9` mumkin squads. Unhe ek-ek karke nahi dekh sakte.

### Input ke baare me sawaal

- Kitne students? **1 se `10^5` tak.**
- Stamina ki range kya hai? **1 se `10^6`.** Zero nahi, negative nahi. Ye zaroori hai: student jodne se sum **kabhi kam nahi hota**.
- Kya stamina values dohra sakti hain? **Haan.** Squad ki sabse kam value kai students share kar sakte hain.
- Kya list sorted hai? **Nahi.**

> **Note:** "Negative nahi" yahan badi baat hai. Negative numbers ke saath chauda squad ka sum chhota ho sakta tha, aur jo idea hum use karenge woh toot jaata. "Bada window, bada sum" use karne se pehle hamesha numbers ka sign jaancho.

### Tareeke ke baare me sawaal

- Kya saare squads aazma sakte hain? **Sahi hai, par `n(n + 1) / 2` squads**, `10^5` students par lagbhag `5 · 10^9`. Bahut dheema.
- Kya students ko sort kar sakte hain? **Nahi.** Lagaatar roll numbers niyam ka hissa hain; sorting unhe tod degi.
- Kya squad ka size fixed hai? **Nahi.** Koi bhi `l ≤ r`.

### Kaam ke kram ke baare me sawaal

- Kya hamein students hamesha roll list ke kram me chahiye? **Haan.** Har squad padosiyon ka block hai, to har auzaar ko kram bachana hai: list par chalne wale stacks, aur uske saath prefix sums.
- Kya left border right se pehle chahiye? **Nahi.** Block ki do borders do alag walks se aati hain, har end se ek. Ye ek doosre par nirbhar nahi, to dono arrays pehle bana kar aakhir me jod sakte hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? Saare stamina ka jod zyada se zyada `10^5 · 10^6 = 10^11` hai, aur minimum zyada se zyada `10^6`, to strength zyada se zyada **`10^17`** hai. Ye 64-bit integer me aati hai (lagbhag `9.2 · 10^18` tak) par 32-bit `int` me nahi. Stamina `10^6` wale ek student ki strength bhi `10^12` hai.
- Kya hamesha jawab hai? **Haan.** Har akela student ek squad hai, to jawab kam se kam 1 hai.
- Kya squad khud print karna hai? **Nahi**, sirf uski strength. Isse output saada rehta hai: ek number, chahe kai squads ki best strength barabar ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 7
only squad: 7 * 7 = 49
```

**Kyun ye example?** Sabse chhota input. Ye yaad dilata hai ki akela student bhi squad hai aur uski strength ek square hai.

```text
s = 3 2
squad 3      3 * 3 = 9
squad 2      2 * 2 = 4
squad 3 2    2 * 5 = 10    best
```

**Kyun ye example?** Yahan dono students lena jeet-ta hai, bhale hi minimum 3 se 2 par gir gaya. Sum itna badha ki keemat chuka di.

```text
s = 1 1000000
squad 1          1 * 1 = 1
squad 1000000    1000000 * 1000000 = 10^12    best
squad both       1 * 1000001 = 1000001
```

**Kyun ye example?** Ab ulta: kamzor student jodi bigaad deta hai, aur mazboot student akela jeet-ta hai. Isse jawab ka size bhi dikhta hai: ek student se `10^12`, jo `2147483647` paar kar chuka hai.

```text
s = 3 1 6 4 5 2 4
some squads:  6 -> 36,  6 4 -> 40,  6 4 5 -> 60,  6 4 5 2 -> 34,  all -> 1 * 25 = 25
best = 60
```

**Kyun ye example?** Ye pehla sample hai. Best squad beech me hai, kamzor students 1 aur 2 ke beech. Na poori list jawab hai, na sabse mazboot student akela.

Jo dikha use likh lete hain:

- Squad me student jodne se sum **hamesha badhta hai** (stamina kam se kam 1 hai).
- Student jodne se minimum sirf **wahi rehta hai ya girta hai**.
- To agar squad badhane par minimum nahi badalta, to badhana kabhi bura nahi.
- Jawab is baat par hai ki best squad ka **sabse kamzor student kaun hai**. Woh pata ho to baaki "jitna ho sake phailao" hai.

### Brute force

Har left end `l` aazmao, aur `r` ko `l` se right ki taraf chalao. Chalta minimum aur chalta sum rakho, taaki har naya `r` `O(1)` ka ho.

```python
def best_strength(s):
    best = 0
    for l in range(len(s)):
        low, total = s[l], 0
        for r in range(l, len(s)):
            low = min(low, s[r])
            total += s[r]
            best = max(best, low * total)
    return best
```

Ye **`O(n^2)`** hai: `n = 10^5` par lagbhag `5 · 10^9` kadam. Har language me bahut dheema. Hamare anti tests me `10^5` students hain, to is idea ka time khatam ho jaata hai. Chhote inputs ke liye ye phir bhi hamara bharosemand checker hai.

`O(n^2)` se tez kya ho sakta hai? Aam dabbe dekhte hain:

- `O(n log n)`: sorting. Yahan allowed nahi, kyunki squad roll list ke kram me lagaatar hai. Par "students ko sabse kamzor se sabse mazboot tak dekho" wala idea phir bhi kaam ka hai, jaisa aage dikhega.
- `O(n)` hashtable ke saath: hum kabhi stamina value dhoondhte nahi, to nahi.
- `O(n)` **prefix sums** ke saath: ye kisi bhi block `l..r` ka sum `O(1)` me dete hain. Isse sum ki keemat hat jaati hai, par blocks abhi bhi `n^2` hain.
- `O(n)` **stack** ke saath: stack har student ke liye dono taraf ka sabse paas strictly chhota student dhoondhta hai. Agar dikha sakein ki har student ka sirf ek block maayne rakhta hai, to prefix sums aur stack milkar `O(n)` dete hain.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. Yahan teesra maayne rakhta hai: "agar minimum nahi badalta, to chauda squad kabhi bura nahi". Ye kehta hai ki best squads hamesha utne chaude hote hain jitna unka minimum jaane de.

**Galat raasta.** Ek lubhaata shortcut: "sabse mazboot student best squad me hona hi chahiye, to usse shuru karke badhao". `s = 10 1 6 6 6` aazmao. Sabse mazboot student akela `10 · 10 = 100` deta hai, aur 10 wale har bade squad me 1 bhi hai, jo zyada se zyada `1 · 29 = 29` deta hai. Par squad `6 6 6` `6 · 18 = 108` deta hai, aur usme 10 nahi hai. **Seekh: min-guna-sum score me kamzor ke bagal ka mazboot student bekaar hai; score sabse kamzor member tay karta hai, to sabse kamzor ka andaaza lagao, sabse mazboot ka nahi.**

**Doosra galat raasta.** Ek aur chatur lagta idea: "poori list se shuru karo aur use chhota karo. Har kadam par kam stamina wala end hatao, kyunki wahi end sabse zyada nuksaan karta hai. Dekhi hui best strength rakho." Min aur sum dobara nikaalein to ye `O(n^2)` hai, par tez update ke saath bhi ye **galat jawab** deta hai. `s = 8 9 7 1 8` aazmao. Poori list `1 · 33 = 33` deti hai. Dono ends 8 hain; maan lo left wala hataya. Ab `9 7 1 8`, aur hum right wala 8 hataate hain (9 se chhota), phir 1, aur `9 7` par `7 · 16 = 112` pahunchte hain. Par best squad `8 9 7` hai, `7 · 24 = 168` ke saath, aur humne uska pehla student pehle hi kadam me phenk diya. Kamzor student 1 **beech** me baitha hai, aur ends se chhota karna achhe students khoye bina use laangh nahi sakta. **Seekh: jab musibat block ke andar ho, borders par greedy chaalein use nahi dekhti; pehle musibat (minimum) dhoondho aur uske aas-paas banao.**

### Optimal

Us seekh ko follow karte hain. Maan lo hamein **pata** hai ki student `i` best squad ka sabse kamzor member hai (agar kai ka minimum barabar ho, to koi bhi chuno). Tab:

- squad ke har student ka stamina `≥ s[i]` hai;
- strength `s[i] · sum` hai.

Agar `s[i]` ko minimum rehna hai, to `i` ke aas-paas kaunsa squad best hai? **Sabse chauda** wala: left me tab tak phailo jab tak stamina `≥ s[i]` hai, aur right me bhi waise hi. Har extra student sum me judta hai aur minimum ko `s[i]` se neeche nahi girata. To `i` ko sabse kamzor maan kar best squad theek woh block hai jo **left ke sabse paas strictly chhote student** aur **right ke sabse paas strictly chhote student** ke beech hai.

Ab poora tark. Asli best squad `l..r` lo aur maan lo `i` usme sabse kam stamina wala student hai. `l..r` ka har student `≥ s[i]` hai, to `l..r`, `i` ke sabse chaude block ke andar baitha hai. Us block ka minimum wahi `s[i]` hai aur sum kam se kam utna hi bada. To uski strength kam se kam best strength jitni hai. Aur woh ek asli squad hai, to uski strength zyada se zyada best jitni hai. Dono barabar hain. **Jawab `n` sabse chaude blocks me sabse bada hai, har student ka ek.**

> **Note:** Ye wahi chaal hai jo lesson ke histogram ke largest rectangle me thi: wahan area `height · width` tha, yahan `stamina · sum` hai. Dono me har element ko roknewala minimum maan kar aazmaya jaata hai, aur jahan tak woh minimum rehta hai wahi sabse chauda hissa uska akela candidate hai.

Dono boundaries 0 se indices ke saath likhte hain:

- `left[i]` = sabse paas index `j < i` jisme `s[j] < s[i]`, ya `-1` agar koi nahi;
- `right[i]` = sabse paas index `j > i` jisme `s[j] < s[i]`, ya `n` agar koi nahi.

Sabse chauda block `left[i] + 1 .. right[i] − 1` hai. Uska sum prefix sums se aata hai: `pre[k] = s[0] + ... + s[k − 1]` ke saath,

```text
total(i)    = pre[right[i]] - pre[left[i] + 1]
strength(i) = s[i] * total(i)
answer      = max over i of strength(i)
```

`left` ek "previous smaller" sawaal hai, lesson wala. Indices ke stack ke saath left se chalo. `i` ke liye har woh index pop karo jiski value `≥ s[i]` hai: woh na `i` ke liye pichhla strictly chhota element ho sakta hai, na `i` ke baad kisi ke liye (kyunki `i` paas hai aur bada nahi). Top par jo bacha woh `left[i]` hai. Phir `i` push karo. `right` wahi walk hai right end se.

Hum `s[j] ≥ s[i]` wale index `j` ko pop karke **bhool** kyun sakte hain? Ek baad wala student `k > i` socho. Agar `s[j]` `k` ke liye pichhli strictly chhoti value hoti, to `s[j] < s[k]`. Par `i`, `k` ke `j` se zyada paas hai, aur `s[i] ≤ s[j] < s[k]`, to `i` aur bhi paas ki strictly chhoti value hoti. Virodh. To `j` kabhi kisi ka jawab nahi ban sakta, aur use phenkne se kuch nahi khota. Yahi ek tark har monotonic stack ka dil hai: **jo element naye wale se door bhi hai aur behtar bhi nahi, woh hamesha ke liye bekaar hai.**

Ye raha `3 1 6 4 5 2 4` par left walk, indices 0 se 6, stack neeche se upar indices ki tarah:

```text
i  s[i]  popped        stack after   left[i]
0  3     -             0             -1
1  1     0 (3)         1             -1
2  6     -             1 2           1
3  4     2 (6)         1 3           1
4  5     -             1 3 4         3
5  2     4 (5), 3 (4)  1 5           1
6  4     -             1 5 6         5
```

Right walk, index 6 se 0 tak, `right = [1, 7, 3, 5, 5, 7, 7]` deta hai. Ab har block:

```text
i  s[i]  block       total   strength
0  3     0..0        3       9
1  1     0..6        25      25
2  6     2..2        6       36
3  4     2..4        15      60
4  5     4..4        5       25
5  2     2..6        21      42
6  4     6..6        4       16
best = 60
```

Student 3 (stamina 4) `6 4 5` par phailta hai aur 60 deta hai, jawab.

Right walk ko bhi do students ke liye haath se jaanch lete hain, kyunki off-by-one galtiyan wahin chhupti hain. Index 6 se neeche chalte hue: index 6 (value 4) ko khaali stack milta hai, to `right[6] = 7 = n`. Index 5 (value 2) 6 ko pop karta hai (`4 ≥ 2`), stack khaali, `right[5] = 7`. Index 4 (value 5) top par 5 dekhta hai jiski value 2 hai, chhoti, to `right[4] = 5`. Index 3 (value 4) wahi 2 dekhta hai, to `right[3] = 5`. Index 2 (value 6) top par 3 dekhta hai jiski value 4 hai, chhoti, to `right[2] = 3`. Index 3 ka block phir `left[3] + 1 = 2` se `right[3] − 1 = 4` tak hai, students `6 4 5`. Bilkul sample ka squad.

Doosra sample, `4 4 1 4 4`, barabar values ke niyam ka achha test hai. Index 0 (value 4) ke liye right walk index 1 ke barabar 4 ko paar karke index 2 ke 1 par rukta hai, to uska block `0..1` hai, `4 4`, total 8, strength 32. Index 1 (value 4) ko wahi block milta hai: uska left walk index 0 ke barabar 4 ko paar karke shuru tak pahunchta hai. Index 2 ka 1 poori list leta hai, `1 · 17 = 17`. Indices 3 aur 4 ko block `3..4` milta hai, phir se 32. Jawab 32 hai, do baar mila, jisse koi nuksaan nahi.

**Ab barabar values ka jaal.** Hamari pop condition `s[top] >= s[i]` hai, to dono walks **strictly** chhota student dhoondhte hain aur barabar walon ko **paar** karte hain. Agar hum dono taraf barabar values par bhi ruk jaate to? `s = 5 5` lo. Student 0 apna right side student 1 (barabar) par rokta, to uska block sirf `5` hota, strength 25. Student 1 apna left side student 0 par rokta, block `5`, strength 25. Squad `5 5`, strength `5 · 10 = 50` ke saath, kabhi aazmaya hi nahi jaata! **Seekh: jab value dohra sakti hai, kam se kam ek taraf barabar values ko paar karna hi chahiye, warna barabar values ka block tukdon me kat jaata hai aur poora kisi ko nahi milta.**

Is problem me **dono** taraf barabar values paar karna theek hai: barabar value wale do students ko tab ek hi block aur ek hi strength milti hai, jo sirf max chahiye to nuksaan nahi karta. (Lesson ki contribution problems me, jahan har block ko **ek baar gina** jaana chahiye, hum ek taraf strict aur doosri taraf non-strict lete hain. Yahan hum sirf max lete hain, to dohraav nuksaan nahi karta.)

Pseudocode:

```text
pre[0] = 0; pre[k + 1] = pre[k] + s[k]
left  = previous strictly smaller (stack from the left,  pop while s[top] >= s[i])
right = next strictly smaller     (stack from the right, pop while s[top] >= s[i])
best = 0
for i in 0 .. n - 1:
    total = pre[right[i]] - pre[left[i] + 1]
    best = max(best, s[i] * total)
return best
```

Har walk me har index zyada se zyada ek baar push aur pop hota hai, to poora hal **`O(n)`** hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `pre` ki lambai `n + 1` hai, `pre[0] = 0` ke saath? Haan.
- Kya khaali stack ka jawab `left` ke liye `-1` aur `right` ke liye `n` hai? Haan; tab `left[i] + 1 = 0` aur `right[i] = n` poori list dhak lete hain.
- Kya dono walks `s[top] >= s[i]` par pop karte hain (barabar values paar karte hain)? Haan.
- Kya `total`, `pre[right[i]] − pre[left[i] + 1]` se liya gaya hai, `pre[right[i] − 1]` se nahi? Haan: `pre[k]` ka matlab pehle se "pehli `k` values" hai.
- Kya `pre`, `total`, `strength` aur `best` 64-bit hain? Haan. Java aur C++ me product `(long) s[i] * total` hai, taaki guna khud 64 bits me ho.
- Kya `best` 0 se shuru hota hai? Haan; har strength kam se kam 1 hai, to pehla student use badal deta hai.

JavaScript me numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`. Hamare sums `10^11` se neeche rehte hain, surakshit, par product `10^17` tak ja sakta hai, isliye JavaScript reference guna `BigInt` se karta hai. Python ke integers kabhi overflow nahi hote, to Python reference ko koi fikr nahi. C me `BigInt` nahi hai, par `long long` `10^17` aaraam se rakhta hai.

[[code-tabs]]

Prefix sums ke baad code teen chhote loops hai. Asli kaam is daawe me tha ki sirf `n` squads maayne rakhte hain.

> **Note:** Java aur C++ me ek aam chook hai `long strength = s[i] * total;` jahan `s[i]` ek `int` aur `total` ek `long` hai: woh theek hai, kyunki `total` pehle se 64-bit hai. Par do `int` ke saath `long strength = s[i] * s[j];` assignment se pehle hi overflow ho jaata hai. Pehle ek taraf cast karo.

## Jaancho aur seekho

Pehle sample par aakhri loop ko chalta dekho: har student ke liye sabse chauda block jahan woh sabse kamzor hai, uska total aur uski strength.

[[visual:relay-strength-dry-run]]

### Time complexity kya hai?

Prefix sums `n` kadam lete hain. Har stack walk har index ko ek baar push aur zyada se zyada ek baar pop karta hai, to har walk `2n` kadam. Aakhri loop `n` kadam. Kul milakar Time complexity **`O(n)`** hai, `n = 10^5` par lagbhag `10^6` saade kadam.

```text
method                    n = 10^5
all squads                about 5 * 10^9 steps
widest block per student  about 10^6 steps
```

### Space complexity kya hai?

`O(n)`: arrays `pre`, `left`, `right` aur stack.

### Dilchasp observations

- Histogram jaisi hi tasveer: har student ko height `s[i]` aur **width bhi `s[i]`** wala bar banao. Tab "min guna sum" bars ke neeche aane wale sabse bade rectangle ka area hai, bas bars ki widths ab barabar nahi. Lesson ka histogram woh khaas case hai jahan har width 1 hai.
- `n(n + 1) / 2` me se sirf `n` candidates: minimum fix karne se do-dimensional search (`l` aur `r`) ek-dimensional ban jaata hai (kaun student sabse kamzor hai).
- Tark ko positive values chahiye. Zero ya negative stamina ke saath chauda block ka sum chhota ho sakta hai, aur sabse chauda block uske minimum ke liye best nahi rehta.
- Jawab ko asli squad nahi chahiye, par hum use print kar sakte hain: best `i` ke `left[i] + 1` aur `right[i] − 1` rakh lo.
- Poori list ke sabse kamzor student ka block hamesha poori list hai. To ek candidate hamesha "sab log" hai, aur jawab kabhi `min(s) · sum(s)` se chhota nahi. Kisi bhi output par ye ek jaldi ka sanity check hai.
- Prefix sums aur monotonic stack saath me achha kaam karte hain: stack borders deta hai, prefix sums borders ke beech ka total `O(1)` me dete hain.
- Blocks ki table lesson ki **contribution technique** ka chhota roop hai: wahan har element kai subarrays ka minimum tha aur hum sabko jodte the; yahan har element kai squads ka minimum hai aur hum unme se sirf best, sabse chauda, rakhte hain. Wahi borders, alag sawaal.

### Aam galtiyan

- Sum ya product ke liye `int` lena. Stamina `10^6` wale ek student ki strength hi `10^12` hai.
- Dono taraf barabar values par rukna: `5 5` 50 ki jagah 25 print karta hai.
- `total = pre[right[i] − 1] − pre[left[i]]` lena: ek off-by-one jo aakhri student chhod deta hai aur `left[i]` wala student jod deta hai. Use karne se pehle likho ki `pre[k]` ka matlab kya hai.
- Sabse mazboot student se shuru karke badhana: `10 1 6 6 6` 108 ki jagah 100 print karta hai.
- Saare squads aazmana: sahi, par `O(n^2)`, lagbhag `5 · 10^9` kadam.
- Pehle stamina values sort karna: squad roll list me lagaatar hona chahiye, to sorting problem badal deti hai.
- Poori list ke kamzor end se chhota karna: `8 9 7 1 8` 168 ki jagah 112 print karta hai.

Kitna bharosa kar sakte hain? Brute force ke saath ek **stress test**: 12 tak students ki hazaaron random lists, stamina 1 se 3 (bahut barabar values ke liye) aur 1 se `10^6` bhi, dono jawab milao. Barabar values wala bug chhoti values ki kuch hi lists me dikh jaata hai.

Doosra, jaldi wala check hai **candidates ki haath se ginti**. Kisi bhi list ke liye upar ki table jaise `n` blocks likho aur pakka karo ki woh har student ko kam se kam ek baar dhakte hain, aur poori list ki sabse chhoti value ka block poori list hai. Agar inme se koi fail ho, to koi border galat hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek student, do students jahan jodi jeet-ti hai aur jahan ek student akela jeet-ta hai, sabse bada stamina `10^6`, do barabar students, sab barabar, badhti aur girti lists, do kamzor students ke beech best squad, do mazboot ke beech ek kamzor student, beech me barabar kamzor students, stamina `10^6` wale `10^5` students (strength `10^17`), barabar values ki lambi lines, valley ki shakal, bade values me ek chhoti value, aur aise inputs jahan har squad aazmane me time khatam ho jaata hai.

### Interview follow-ups

- "Jawab modulo `10^9 + 7` print karo." Pehle exact 64-bit values se max lo, aur sirf phir remainder. Tulna se pehle remainder lena galat numbers ki tulna karega.
- "Strength = minimum guna lambai, sum ki jagah." Tab ye bilkul lesson ka histogram ka largest rectangle hai: `s[i] · (right[i] − left[i] − 1)`.
- "Strength = maximum guna sum." Tab best squad hamesha poori list hai (sab kuch sirf badhta hai), to stack ki zaroorat nahi. Auzaar uthane se pehle formula dhyan se padho.
- "Squad me kam se kam `k` students hone chahiye." `i` ke aas-paas sabse chauda block `k` se chhota ho sakta hai; tab `i` kisi valid squad ka sabse kamzor nahi ho sakta, kyunki minimum `s[i]` wala har valid squad usi block ke andar hai. To aise `i` chhod do.
- "Sabse badi strength wala squad lautao, aur barabari par sabse chhota." Har `i` ka block rakho, aur pehle strength se phir lambai se tulna karo.
- "Values zero ya negative ho sakti hain." Sabse chaude block wala tark toot jaata hai, kyunki chauda block ka sum chhota ho sakta hai. Tab alag tareeka chahiye. Interview me shuru karne se pehle ye sawaal wapas poochhna achha hai.
- "Kai coaches roll list ki alag ranges `l..r` ke baare me poochhte hain: har range ke andar best squad." Ab `i` ka sabse chauda block range ki borders par katna chahiye, aur har query ka jawab badal jaata hai. Iske liye bhaari auzaar chahiye jo baad ke chapters me aate hain; ye achha example hai ki sawaal me chhota badlaav poora tareeka kaise badal deta hai.

**Reflection naye idea ko purane se jodta hai: lesson ke histogram ne har bar ko sabse chhota maan kar jitna ho sake phailaya, aur wahi chaal, width ki jagah prefix sum ke saath, ek pass me sabse mazboot squad dhoondhti hai, kyunki jo squad apni sabse kamzor value nahi girata woh badhne par sirf mazboot hota hai.**
