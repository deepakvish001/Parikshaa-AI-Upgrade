## Samasya

**Hisar me Gagan ki class digit square game khelti hai. Ek student ek poora number `n` bolta hai (1 ≤ n ≤ 10^9). Ek step me `n` ko uske digits ke squares ke sum se badla jaata hai. Agar number 1 ban jaaye, to shuruaat happy hai. Warna number loop 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 me gir jaata hai, aur shuruaat sad hai. `HAPPY` aur 1 pehli baar aane tak ke steps chhaapo, ya `SAD` aur 4 pehli baar aane tak ke steps.**

```text
Input:  7
Output: HAPPY 5

Input:  999999999
Output: SAD 12
```

Ye problem 2 loop ideas jodta hai jo tum pehle se jaante ho. Pehla digit loop hai: `while (m > 0)`, `m % 10` lo, phir `m / 10`. Doosra ek aisa loop hai jo kuch hone **tak** chalta hai, jab tumhe pehle se nahi pata ki kitne rounds chahiye. Naya hunar ye hai ki ek ko doosre ke andar rakho aur phir bhi dono loops saaf rakho: andar wala loop har baar naye sire se shuru ho, aur bahar wala loop sahi pal par ruke, na ek step pehle, na ek step baad, aur na kabhi nahi.

## Samasya samjho

**Input.** 1 line jisme 1 number `n` hai. Starter me ye pehle se padha hua hai.

**Output.** 1 line: ek shabd, ek space aur ek number, jaise `HAPPY 5` ya `SAD 12`.

Code se pehle, chalo dhyaan wale sawaal poochhte hain.

- Ek step kya hai? `n` ka har digit `d` lo, uska square karo, aur squares jodo. 130 ke liye ye 1 + 9 + 0 = 10 hai. Digit 0 kuch nahi jodta.
- Kya `n` pehle se 1 ho sakta hai? **Haan.** Tab wo happy hai, aur koi step nahi chahiye: `HAPPY 0`.
- Kya `n` pehle se 4 ho sakta hai? **Haan.** Tab wo 0 steps ke saath sad hai: `SAD 0`.
- Kya sad number baad me 1 tak pahunch sakta hai? **Nahi.** Ek baar number 8 numbers wale loop me aa gaya, to wo hamesha usi loop me ghoomta rehta hai. 1 usme nahi hai.
- Kya sad number hamesha 4 se guzarta hai? **Haan.** Loop me 8 numbers hain, aur 4 unme se ek hai. Sad number loop me 16 ya 89 par jud sakta hai, par uske chakkar lagate hue use 7 aur steps ke andar 4 tak pahunchna hi hai.
- Numbers kitne bade ho sakte hain? Shuruaat 10^9 tak ho sakti hai. Par ek step ke baad, zyada se zyada 10 digits wala number zyada se zyada 9 × 81 = 729 deta hai (999999999 ke liye), kyunki 1000000000 sirf 1 deta hai. Isliye har value 32-bit `int` me aa jaati hai.

> **Note:** Hum **steps** ginte hain, yaani teer, numbers nahi. Chain 7 → 49 → 97 → 130 → 10 → 1 me 6 numbers hain par sirf 5 teer. Jawab 5 hai.

## Hal tak pahuncho

Chalo chhoti shuruaaton par game haath se khelte hain aur jo dikhe use tables me likhte hain.

**Udaharan 1:** `n = 7` → `HAPPY 5`

Kyun ye example? Ye pehla sample hai, ye happy hai, aur iski chain itni chhoti hai ki har digit haath se jaancha ja sake.

| Step | Number | Uske digits ke squares | Sum |
|---|---|---|---|
| 1 | 7 | 49 | 49 |
| 2 | 49 | 16 + 81 | 97 |
| 3 | 97 | 81 + 49 | 130 |
| 4 | 130 | 1 + 9 + 0 | 10 |
| 5 | 10 | 1 + 0 | 1 |

Step 5 ke baad number 1 hai, isliye hum ruk jaate hain. Ginti 5 hai.

**Udaharan 2:** `n = 2` → `SAD 1`

Kyun ye example? Ye sabse chhoti sad shuruaat hai. Pehla hi step 2 × 2 = 4 deta hai. Agar hum chalte rehte, to 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 → 16 → … baar baar dikhta. Number 1 kabhi nahi aata. Jo loop sirf 1 ka intezaar kare, wo yahan hamesha chalta rahega.

**Udaharan 3:** `n = 1` aur `n = 4` → `HAPPY 0` aur `SAD 0`

Kyun ye example? Kuch bhi nahi hona hai. Hamare loop ko step karne se **pehle** rukne ka niyam jaanchna chahiye, taaki wo 0 baar chal sake. Agar jaanch pehle step ke baad hoti, to `n = 1` phir se 1 tak ek step karta aur `HAPPY 1` chhaapta, jo galat hai.

**Udaharan 4:** `n = 999999999` → `SAD 12`

Kyun ye example? Ye doosra sample hai, sabse bada digit sum, aur chain loop me 16 par judti hai, 4 par nahi. Isliye ye dikhata hai ki humein 4 khud aane tak kyun chalte rehna hai.

| Step | Step ke baad number |
|---|---|
| 1 | 729 |
| 2 | 134 |
| 3 | 26 |
| 4 | 40 |
| 5 | 16 |
| 6 | 37 |
| 7 | 58 |
| 8 | 89 |
| 9 | 145 |
| 10 | 42 |
| 11 | 20 |
| 12 | 4 |

Step 5 par number 16 hai, jo pehle se loop me hai. Par problem 4 pehli baar aane tak ke steps maangta hai, isliye hum 7 aur steps karte hain aur step 12 par rukte hain.

**Examples se humne kya seekha?**

1. Har step ek chhota digit loop hai: use apna sum chahiye jo 0 se shuru ho.
2. Bada loop tab tak chalta hai jab tak number 1 ya 4 na ho. Humein sirf yahi 2 rukne wale values chahiye.
3. Jaanch har step se pehle hoti hai, isliye shuruaat 1 aur 4 ka jawab 0 hai.

**Game hamesha 1 ya 4 par kyun khatam hota hai?** Statement ye batata hai, par ye dekhna faayde ka hai ki bade numbers bhaag kyun nahi sakte. Ek number ki tulna usi lambai ke number se milne wale sabse bade squares ke sum se karo.

| Digits | Aisa sabse chhota number | Squares ka sabse bada sum |
|---|---|---|
| 1 | 1 | 81 |
| 2 | 10 | 162 |
| 3 | 100 | 243 |
| 4 | 1000 | 324 |
| 10 | 1000000000 | 810 |

4 digits se aage, sabse bada mumkin sum us lambai ke sabse chhote number se bhi chhota hai. Isliye 4 ya zyada digits wala number ek step me hamesha chhota hota hai. 1000 se neeche ka number 999 ke liye zyada se zyada 9 × 81 = 243 deta hai, isliye wo 1000 se neeche hi rehta hai. Matlab chain jaldi hi 1 se 999 ke numbers ke beech rehne lagti hai aur wahin rehti hai. Aise sirf 999 numbers hain, isliye zyada se zyada 999 aur steps ke baad koi number wapas aana hi hai, aur tab se chain dohraati hai. Logon ne 1 se 999 tak sab computer se jaanche hain: har chain ya to 1 par khatam hoti hai, jo khud ko dohraata hai, ya 8 numbers wale us loop me jisme 4 hai. Koi teesra loop nahi hai. Isiliye 2 rukne wale values 1 aur 4 kaafi hain.

> **Note:** "Sirf 2 ant" wala hissa tumhe khud prove nahi karna; statement ye deta hai. Par upar wali table ek kaam ki aadat hai: `while (...)` likhne se pehle poochho "kya ye loop hamesha chal sakta hai?" aur wajah dhoondho ki kyun nahi.

**Observations.**

- Digits ka kram fark nahi daalta: 13 aur 31 dono 1 + 9 = 10 dete hain.
- Zeros fark nahi daalte: 130, 103 aur 13 sab 10 dete hain.
- 10 ki har power, jaise 10, 100 ya 10^9, bilkul 1 step me happy hai.
- Ginti hamesha chhoti hai. 10^9 tak ke har `n` ke liye ye zyada se zyada 16 hai, jaise 15999 ke liye.

### Brute force

Jo beginner rukne ke niyam par bharosa nahi karta wo ye kar sakta hai: ek fixed, badi ginti ke steps karo, maan lo 1000, aur wo pehla step yaad rakho jab number 1 ya 4 ho.

```text
READ n
found ← -1
IF n = 1 OR n = 4 THEN found ← 0
FOR step FROM 1 TO 1000:
    n ← sum of the squares of the digits of n
    IF found = -1 AND (n = 1 OR n = 4) THEN
        found ← step
        remember the word: HAPPY if n = 1, else SAD
PRINT the word and found
```

Ye sahi hai, kyunki har chain zyada se zyada 16 steps me 1 ya 4 tak pahunchti hai, 1000 se bahut neeche. Uske baad loop bekaar kaam karta rehta hai: ek baar number 1 hua to 1 hi rehta hai, aur ek baar 4 hua to loop me ghoomta hai. Hamara brute digits number ke text se leta hai, `% 10` se alag tareeka, isliye ye chhote tests ke liye ek achha alag checker hai.

Iski kamzori ye hai ki 1000 ek andaaza hai. Agar steps 1000 se zyada ho sakte, to ye galat jawab chhaapta aur humein pata bhi nahi chalta. Optimal tareeka theek tab rukta hai jab jawab pata ho, isliye use koi andaaza nahi chahiye.

**Ek galat mod: sirf 1 par rukna.** Kai learners ka pehla idea ye hota hai:

```text
WHILE n ≠ 1:
    n ← sum of the squares of the digits of n
    steps ← steps + 1
```

Ye 7 ke liye chalta hai. Par 2 ke liye number 4, 16, 37, …, 20, 4, 16, … chalta hai aur kabhi 1 nahi banta. Loop kabhi khatam nahi hota, aur judge kehta hai **Time limit exceeded**. Ilaaj ye hai ki 4 par bhi ruko.

### Optimal

Bahar wala loop tab tak chalao jab tak number na 1 ho na 4. Andar, number ki ek copy par digit loop chalao.

```text
READ n
steps ← 0
WHILE n ≠ 1 AND n ≠ 4:
    s ← 0
    m ← n
    WHILE m > 0:
        d ← m mod 10
        s ← s + d × d
        m ← m div 10
    n ← s
    steps ← steps + 1
IF n = 1 THEN PRINT "HAPPY", steps
ELSE PRINT "SAD", steps
```

Isme 3 chhote faisle dekho.

1. **`s ← 0` bahar wale loop ke andar hai.** Har step ko naya sum chahiye. Agar `s` sirf ek baar, bahar wale loop se pehle, 0 kiya jaaye, to step 2 purane 49 me 49 ke squares jod deta hai aur 97 ki jagah 146 deta hai. Phir numbers sirf badhte hain, kabhi 1 ya 4 tak nahi aate, aur loop kabhi nahi rukta.
2. **Digit loop ek copy `m` par chalta hai.** Ye `m` ko 0 tak mita deta hai. Yahan `n` ko turant baad naya value milta hai, isliye `n` khud use karna bhi chal jaata. Par copy poore step me `n` ko poora rakhti hai, jisse trace padhna aasaan hota hai aur tum baad me bina kisi hairani ke `n` chhaap ya jaanch sakte ho.
3. **`steps ← 0`, 1 nahi.** Ginti teeron ki hai. Kisi bhi step se pehle 0 teer hain.

> **Note:** Condition `n ≠ 1 AND n ≠ 4` hai. Kai learners yahan OR likh dete hain. Par "n 1 nahi hai ya n 4 nahi hai" har number ke liye sach hai, 1 ke liye bhi (1, 4 nahi hai) aur 4 ke liye bhi (4, 1 nahi hai), isliye wo loop kabhi nahi rukta. Kisi bhi ek value par rukne ke liye, aage chalne ke liye dono "barabar nahi" jaanch sach honi chahiye.

**Ek aur galat mod: 1 se ginna.** Agar `steps` 1 se shuru ho, jaise shuru wala number bhi ek step ho, to har jawab 1 zyada aata hai: 7 ke liye `HAPPY 6`, aur 1 ke liye `HAPPY 1`. Samples ise turant pakad lete hain.

## Code likho

Submit karne se pehle ye list dekho.

- Kya bahar ki condition `n != 1 && n != 4` hai, AND ke saath?
- Kya `s = 0` bahar wale loop ke andar, digit loop se theek pehle, likha hai?
- Kya digit loop ek copy `m` par `d * d`, yaani square, jodta hai?
- Kya `n = s` aur `steps++` digit loop khatam hone ke baad aate hain, uske andar nahi?
- Kya `steps` 0 se shuru hota hai?
- Kya `1` aur `4` `HAPPY 0` aur `SAD 0` chhaapte hain?
- Kya shabd capitals me hain, number se pehle 1 space ke saath?

**`int` kaafi kyun hai?** Shuruaat zyada se zyada 10^9 hai, jo 2147483647 se neeche hai, sabse bada 32-bit `int`. Pehle step ke baad har value zyada se zyada 729 hai. Ek step ka sum `s` zyada se zyada 10 × 81 = 810 hai. Kuch bhi limit ke paas nahi aata, isliye har language me `int` safe hai, aur JavaScript ka `Number` yahan bilkul sahi hai.

**Har line theek kahan jaati hai?** Ek achha test ye hai ki apna code Udaharan 1 ke steps ki tarah bolkar padho. "Kya 7, 1 ya 4 ke barabar hai? Nahi. Sum 0 se shuru karo. Copy 7 lo: digit 7, 49 jodo, copy 0 hai, digit loop khatam. Number ab 49 hai. Ye 1 step tha." Agar tumhara code tumse kuch aur bulwaye, jaise "purane sum me 49 jodo", to tumne bug dhoondh liya.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 7`, par code ka dry run karte hain.

[[visual:happy-dry-run]]

| Bahar wale loop ka pass | Pehle n | Digit loop ke baad s | Baad me n | steps |
|---|---|---|---|---|
| 1 | 7 | 49 | 49 | 1 |
| 2 | 49 | 97 | 97 | 2 |
| 3 | 97 | 130 | 130 | 3 |
| 4 | 130 | 10 | 10 | 4 |
| 5 | 10 | 1 | 1 | 5 |

Pass 5 ke baad jaanch `n != 1` fail hoti hai, isliye loop rukta hai aur program `HAPPY 5` chhaapta hai. Pass 4 dekho: digit loop daayein se 3 digits dekhta hai, 0, 3 aur 1. 0 kuch nahi jodta, aur loop phir bhi khatam hota hai kyunki teesre digit ke baad copy 0 ho jaati hai.

Doosre sample ke liye table me 12 rows hoti. 5th row 16 par khatam hoti, jo loop me hai, aur 12th 4 par. Tab jaanch `n != 4` fail hoti hai aur program `SAD 12` chhaapta hai.

**Haath se try karne ke liye aur tests.**

- `1` → `HAPPY 0` aur `4` → `SAD 0`: loop 0 baar chalta hai.
- `10` → `HAPPY 1`: ek step, 1 + 0 = 1.
- `16` → `SAD 7`: ye loop ke andar se shuru hota hai, par 4 par nahi, isliye ise 7 steps chahiye.
- `1000000000` → `HAPPY 1`: sabse bada input sabse aasaan me se ek hai.

**Humne kaise jaancha.** Brute force 1000 steps karta hai aur digits text se leta hai. Tez code digits `% 10` se leta hai aur turant rukta hai. Humne dono ko bahut si random shuruaaton par, chhoti aur badi, aur upar ke saare edge cases par chalaya. Wo hamesha milte hain.

**Time complexity (samay) kya hai?** 10^9 tak ke kisi bhi `n` ke liye bahar wala loop zyada se zyada 16 baar chalta hai. Har pass digit loop ek baar chalata hai, aur ek number me zyada se zyada 10 digits hain. To kaam zyada se zyada lagbhag 16 × 10 = 160 chhote operations hai: aam taur par O(steps × digits). Brute force hamesha 1000 steps karta hai, to wo bekaar zyada kaam karta hai, haalanki yahan phir bhi tez hai.

**Space complexity kya hai?** O(1): sirf `n`, `m`, `d`, `s` aur `steps`.

**Aam galtiyan.**

- Sirf 1 par rukna, jisse sad numbers hamesha ghoomte rehte hain.
- Rukne ki condition me AND ki jagah OR likhna, jisse loop kabhi nahi rukta.
- `s = 0` sirf ek baar, bahar wale loop ke bahar, set karna.
- Square `d * d` ki jagah digit `d` jodna.
- `steps` 1 se shuru karna, ya teeron ki jagah numbers ginna.
- `n = s` digit loop ke andar rakhna, jisse number tab badal jaata hai jab uske digits abhi padhe ja rahe hain.

> **Note:** Jaldi self-test ke liye `1`, `4`, `2` aur `16` chalao. Ye dono shabdon ke liye 0-step case, sabse chhoti sad chain, aur ek aisi shuruaat jaanchte hain jo loop me hai par 4 par nahi.

**Dilchasp observations.**

- 1 se 1000 tak 143 happy numbers hain.
- Kyunki digits ka kram fark nahi daalta, 79, 97, 709 aur 970 sab happy hain, bilkul 7 ki tarah: har ek 1 step me 130 deta hai, aur 130, 7 ki chain me hai.
- "Bade numbers chhote hote hain" wala yahi tark kai digit games me chalta hai, jaise digits ka sum ya unke cubes ka sum.

**Related problems.** `collatz-steps` ek aur steps-gino game hai jisme loop ek rukne wale value tak chalta hai. `armstrong-number-check` ek digit loop use karta hai jo digits ki powers jodta hai. `kaprekar-routine-steps` ek 4-digit game hai jo hamesha 6174 par khatam hota hai.

**Interview follow-up.** Agar kisi ne na bataya hota ki loop me 4 hai, to? Tab tumhe bina array ke pehchaanna hoga ki koi bhi number kab wapas aaya. Ek mashhoor trick ek hi chain par 2 runners use karti hai: ek dheema jo ek baar me 1 step karta hai aur ek tez jo 2. Agar loop hai, to tez wala dheeme ko uske andar pakad leta hai. Agar chain 1 par khatam hoti hai, to dono runners 1 tak pahunchte hain. Isme sirf 2 variables chahiye.

**Digit square game me, jab tak `n` na 1 ho na 4 tab tak loop chalao, har step ke liye naya sum 0 se shuru karo, digits ek copy se lo, teer 0 se gino, aur shabd ke saath ginti chhaapo.**
