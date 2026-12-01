## Samasya

**Malappuram me Shahana school mele me ek trick dikhati hai. Ek visitor ek 4-digit number `n` likhta hai (1000 ≤ n ≤ 9999) jiske saare digits same nahi hain. Ek step me `big` 4 digits sabse bade se sabse chhote tak hai, `small` wahi digits sabse chhote se sabse bade tak hai, aur naya `n` hai `big − small`. Har value ko 4 digits ka maana jaata hai, shuru ke zeros ke saath. `n` ke 6174 banne tak ke steps chhaapo.**

```text
Input:  3524
Output: 3

Input:  2111
Output: 5
```

Ye problem 2 loop ideas jodta hai. Bahar wala loop ek rukne wale value, yahan 6174, ke aane **tak** chalta hai aur apne rounds ginta hai. Har round ke andar humein `n` ke digits kram me chahiye, aur unhe sort karne ke liye humare paas arrays nahi hain. Isliye hum digit loop ko naye tareeke se use karte hain: hum ginte hain ki har digit kitni baar aata hai, aur phir un ginti se `big` aur `small` banate hain. Ek nayi baat ye hai ki digit loop bilkul 4 baar chalna chahiye, "jab tak number 0 se upar hai" nahi, kyunki yahan shuru ke zeros asli digits hain.

## Samasya samjho

**Input.** 1 line jisme 1 number `n` hai. Starter me ye pehle se padha hua hai.

**Output.** 1 line jisme 1 number: steps ki ginti.

Chalo pehle dhyaan wale sawaal poochhte hain.

- Ek step kya hai? 4 digits ko ghatte kram me rakho to `big`, badhte kram me rakho to `small`, aur ghatao. 3524 ke liye ye 5432 − 2345 = 3087 hai.
- Kya game ke dauraan `n` 1000 se neeche ja sakta hai? **Haan.** 2111 deta hai 2111 − 1112 = 999. Tab use 0999 sochna hai, digits 0, 9, 9 aur 9 ke saath.
- 0 digit ka kya hota hai? `big` me wo aakhir me jaata hai, aur `small` me shuru me. 0999 ke liye `big` 9990 hai aur `small` 0999 hai, jo number ki tarah bas 999 hai.
- 5555 jaise numbers allowed kyun nahi hain? Unke `big` aur `small` barabar hain, isliye fark 0 hai, aur 0000 hamesha 0 rehta hai. Trick unke liye nahi chalti.
- Kya `n` pehle se 6174 ho sakta hai? **Haan.** Tab koi step nahi chahiye aur jawab 0 hai.
- Values kitni badi hoti hain? `big` zyada se zyada 9999 hai, isliye har value aaraam se 32-bit `int` me aati hai.

> **Note:** "4 digits" is problem ka dil hai. Number 999 me aam zindagi me 3 digits hain, par is game me 4: 0, 9, 9 aur 9. Digits lene wala har loop bilkul 4 rounds chalna chahiye.

## Hal tak pahuncho

Chalo trick haath se khelte hain aur har step ek table me likhte hain.

**Udaharan 1:** `n = 3524` → `3`

Kyun ye example? Ye pehla sample hai, isme 4 alag digits hain, aur ye jaldi 6174 tak pahunchta hai.

| Step | n | big | small | big − small |
|---|---|---|---|---|
| 1 | 3524 | 5432 | 2345 | 3087 |
| 2 | 3087 | 8730 | 0378 | 8352 |
| 3 | 8352 | 8532 | 2358 | 6174 |

Step 3 ke baad value 6174 hai, isliye jawab 3 hai. Step 2 me hi humein ek 0 milta hai: wo `big` ke aakhir me aur `small` ke shuru me jaata hai.

**Udaharan 2:** `n = 2111` → `5`

Kyun ye example? Ye doosra sample hai, aur iska pehla step 1000 se neeche girta hai. Agar hum yahan shuru wala zero bhool gaye, to uske baad sab galat ho jaata hai.

| Step | n | big | small | big − small |
|---|---|---|---|---|
| 1 | 2111 | 2111 | 1112 | 0999 |
| 2 | 0999 | 9990 | 0999 | 8991 |
| 3 | 8991 | 9981 | 1899 | 8082 |
| 4 | 8082 | 8820 | 0288 | 8532 |
| 5 | 8532 | 8532 | 2358 | 6174 |

Agar step 2 sirf 3 digits 9, 9 aur 9 use karta, to `big` aur `small` dono 999 hote, fark 0 hota, aur game 0 par atak jaata.

**Udaharan 3:** `n = 6174` → `0`, aur `n = 7641` → `1`

Kyun ye example? 6174 ko koi step nahi chahiye, isliye hamare loop ko har step se **pehle** rukne ka niyam jaanchna chahiye aur 0 baar chal paana chahiye. 7641 me 6174 wale hi digits hain aur ye 1 step me wahan pahunchta hai: 7641 − 1467 = 6174. Agar hum 6174 se shuru karke phir bhi ek step karein, to phir 6174 milta hai, isiliye jo loop pehle step karta hai wo 0 ki jagah 1 chhaapta hai.

**Udaharan 4:** bina array ke `n = 3087` ka `big` aur `small` banana

Kyun ye example? Ye ginti wala tareeka ek aise number par dikhata hai jisme 0 hai, wahi case jisme dhyaan chahiye.

Hum digits `d` par 9 se 0 tak chalte hain. Har `d` ke liye hum ginte hain ki 3087 ke 4 digits me se kitne `d` ke barabar hain, aur `d` ko utni baar jodte hain.

| d | Kitne digits d ke barabar | Baad me big |
|---|---|---|
| 9 | 0 | 0 |
| 8 | 1 | 8 |
| 7 | 1 | 87 |
| 6, 5, 4 | 0 | 87 |
| 3 | 1 | 873 |
| 2, 1 | 0 | 873 |
| 0 | 1 | 8730 |

Ginne ke liye hum ek copy `m = 3087` lete hain aur uska aakhri digit 4 baar dekhte hain: 7, 8, 0, 3. Har baar use `d` se milate hain aur phir `m / 10` se hata dete hain. Jodne ke liye hum `big = big * 10 + d` use karte hain, wahi "daayein sire par ek digit jodo" step jo number ulta karta hai.

`small` ke liye hum `d` par 0 se 9 tak chalte hain. 0 sabse pehle judta hai: `small = 0 * 10 + 0 = 0`. Phir 3, 7 aur 8 se 3, 37 aur 378 milte hain. To `small` 378 hai, jo 4 digits me 0378 hai. Shuru wale zero ne bina kisi khaas code ke apna kaam kiya: usne bas `small` ko chhota kar diya.

**Humne kya seekha?**

1. Bahar wala loop tab tak chalta hai jab tak `n` 6174 nahi hai aur apne rounds ginta hai.
2. Har round har digit `d` ko bilkul 4 rounds wale loop se ginta hai, isliye shuru ke zeros bhi gine jaate hain.
3. `big` me `d` 9 se 0 tak; `small` me `d` 0 se 9 tak; dono `x * 10 + d` se jodte hain.

> **Note:** 3 levels dekho: game ke steps, phir 10 digits `d`, phir `n` ki 4 jagahein. Ye bahut lagta hai, par har level ek aisa loop hai jo tum jaante ho. Inhe andar se bahar ki taraf likho aur test karo: pehle ek `d` ke liye 4-round ginti, phir ek `n` ke liye `big`, phir poora game.

**Observations.**

- `small` hamesha `big` hi hai, uske 4 digits ulte kram me. 8730 ke liye wo 0378 hai.
- `big − small` hamesha 9 ka multiple hai, kyunki `big` aur `small` ka digit sum same hai. 3087, 8352 aur 6174 sab 9 ke multiples hain.
- Har allowed shuruaat zyada se zyada 7 steps me 6174 tak pahunchti hai. Ye raha ki 8991 allowed shuruaaton me se kitni ko kaunsi ginti chahiye:

| Steps | Shuruaatein |
|---|---|
| 0 | 1 |
| 1 | 356 |
| 2 | 519 |
| 3 | 2124 |
| 4 | 1124 |
| 5 | 1379 |
| 6 | 1508 |
| 7 | 1980 |

### Brute force

`big` dhoondhne ka ek dheema par bilkul seedha tareeka ye hai: ye sabse bada 4-digit value hai, shuru ke zeros allowed, jo bilkul `n` wale hi digits use kare. To 9999 se 0 tak har value try karo, aur pehle aise value par ruko jiske digits same hon. "Same digits" ka matlab hai ki 0 se 9 tak har `d` ke liye, 4 digits me `d` ki ginti dono numbers me same ho.

```text
FUNCTION same digits (a, b):
    FOR d FROM 0 TO 9:
        count d among the 4 digits of a, and among the 4 digits of b
        IF the counts differ THEN answer false
    answer true

READ n
steps ← 0
WHILE n ≠ 6174:
    big ← 9999
    WHILE NOT same digits (big, n): big ← big − 1
    small ← 0
    WHILE NOT same digits (small, n): small ← small + 1
    n ← big − small
    steps ← steps + 1
PRINT steps
```

Ye sahi hai: neeche jaate hue pehla match sabse bada kram hai, aur upar jaate hue pehla match sabse chhota. Par ek khoj hazaaron values try kar sakti hai, aur har try 4 rounds ki 10 ginti chalati hai. 7 steps tak ke saath ye ek chhote se jawab ke liye laakhon operations hain. Ye humein behtar idea bhi dikhata hai: humein sirf digits ki ginti chahiye, isliye khojne ki jagah hum `big` aur `small` seedhe unse bana sakte hain.

**Ek galat mod: `while (m > 0)` se digits ginna.** Ye pichhle chapters ka digit loop hai, aur ye natural lagta hai. Par 0999 ke liye copy `m` 999 hai, aur loop 3 rounds ke baad ruk jaata hai. 0 kabhi gina nahi jaata, isliye `big` aur `small` dono 999 hain aur agla value 0 hai. 0 se loop baar baar 0 deta hai: program kabhi 6174 tak nahi pahunchta aur judge kehta hai **Time limit exceeded**. Ilaaj bilkul 4 rounds ka loop hai.

### Optimal

`big` aur `small` digits ki ginti se banao.

```text
READ n
steps ← 0
WHILE n ≠ 6174:
    big ← 0
    FOR d FROM 9 DOWN TO 0:
        c ← 0
        m ← n
        REPEAT 4 TIMES:
            IF m mod 10 = d THEN c ← c + 1
            m ← m div 10
        REPEAT c TIMES: big ← big × 10 + d
    small ← 0
    FOR d FROM 0 UP TO 9:
        (count c the same way)
        REPEAT c TIMES: small ← small × 10 + d
    n ← big − small
    steps ← steps + 1
PRINT steps
```

Isme 3 chhote faisle maayne rakhte hain.

1. **`c ← 0` aur `m ← n` har `d` ke liye phir se aate hain.** Har digit ko apni ginti aur nayi copy chahiye, kyunki 4-round loop `m` ko mita deta hai.
2. **Ginti wala loop 4 rounds chalta hai, `while m > 0` nahi.** Yahi shuru ke zeros bachata hai.
3. **Step hone ke baad gina jaata hai.** Jaanch `n ≠ 6174` upar hoti hai, isliye 6174 0 deta hai, aur har poora step bilkul 1 jodta hai.

**Ek aur galat mod: ek step pehle rukna.** Kuch learners agla value nikaalte hain aur jaise hi wo 6174 ho, ruk jaate hain: "agar `big − small` 6174 hai, to break". Par tab jis step ne 6174 banaya wo kabhi gina nahi jaata. 3524 ke liye ye 3 ki jagah 2 chhaapta hai. Jo step 6174 tak pahunchta hai wo ek asli step hai.

**Teesra galat mod: `do-while`.** `do-while` loop kuch bhi jaanchne se pehle 1 step karta hai. 6174 ke alawa har shuruaat ke liye ye sahi ginti deta hai, par khud 6174 1 deta hai, kyunki 7641 − 1467 phir 6174 hai. Sirf `n = 6174` wala test ise pakadta hai.

> **Note:** Counter wale loop ke liye 2 sawaal poochho. Kya ye 0 baar chal sakta hai jab chalna chahiye? Kya aakhri round gina jaata hai? Yahan `6174` pehle sawaal ka jawab deta hai aur `7641`, jawab 1 ke saath, doosre ka.

## Code likho

Submit karne se pehle ye list dekho.

- Kya bahar wala loop `while (n != 6174)` hai, jaanch upar ke saath?
- Kya ginti wala loop bilkul 4 rounds ka hai, aur `while (m > 0)` nahi?
- Kya `c = 0` aur `m = n` har `d` ke liye phir se set hote hain?
- Kya `big` me `d` 9 se 0 tak, aur `small` me `d` 0 se 9 tak hai?
- Kya `big = 0` aur `small = 0` har step me phir se set hote hain?
- Kya `n = big - small` aur `steps++` dono banne ke baad aate hain?
- Kya `6174` 0 chhaapta hai, aur `2111` 5?

**Kya `int` kaafi hai?** Haan. `big` zyada se zyada 9999 hai, `small` zyada se zyada `big` hai, aur fark 0 aur 9999 ke beech hai. Ginti zyada se zyada 7 hai.

**0999 ke liye apna code bolkar padho.** "Copy 999 hai. Round 1: aakhri digit 9. Round 2: 9. Round 3: 9. Round 4: copy 0 hai, aur uska aakhri digit 0 hai." Agar tumhare loop me round 4 nahi hai, to 0 kho jaata hai. 4-round loop me `0 % 10` 0 hai aur `0 / 10` 0 hai, isliye extra round safe hai aur shuru wala zero ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3524`, par code ka dry run karte hain.

[[visual:kaprekar-dry-run]]

| Bahar wale loop ka round | Pehle n | big | small | Baad me n | steps |
|---|---|---|---|---|---|
| 1 | 3524 | 5432 | 2345 | 3087 | 1 |
| 2 | 3087 | 8730 | 378 | 8352 | 2 |
| 3 | 8352 | 8532 | 2358 | 6174 | 3 |

Round 3 ke baad jaanch `n != 6174` fail hoti hai, isliye loop rukta hai aur program 3 chhaapta hai. Round 2 me `small` 378 ki tarah rakha jaata hai, wo number jiska matlab 0378 hai.

Doosre sample, `2111`, ke liye table me 5 rounds hain. Round 2 me ginti wala loop digits 9, 9, 9 aur phir 0 dekhta hai, isliye `big` 9990 hai aur `small` 999, aur game 8991 tak aage badhta hai.

**Haath se try karne ke liye aur tests.**

- `6174` → 0: loop 0 baar chalta hai.
- `7641` aur `1467` → 1: har ek ka ek step.
- `1000` → 5: 1000 − 0001 = 999 ko turant shuru ke zeros chahiye.
- `9831` → 7: sabse lambi yaatraon me se ek.

**Humne kaise jaancha.** Hamara brute force `n` ko shuru ke zeros ke saath 4 characters me likhta hai, characters sort karta hai, aur unhe dono taraf se padhta hai. Ye kabhi `% 10` use nahi karta, isliye ye ek achhi alag jaanch hai. Humne ise tez code ke saath random shuruaaton par, 3 same digits wali shuruaaton par, zeros wali shuruaaton par, aur upar ke har edge case par chalaya. Wo hamesha milte hain.

**Time complexity (samay) kya hai?** Zyada se zyada 7 steps hain. Har step me `big` aur `small` dono 10 digits par chalte hain, aur har digit ko 4 rounds ki ginti chahiye, isliye ek step lagbhag 2 × 10 × 4 = 80 chhote operations hai, plus zyada se zyada 8 jodna. Kul milakar ye lagbhag 7 × 80 = 560 operations hai: O(steps × 80). Khoj wale brute force ko laakhon chahiye ho sakte hain.

**Space complexity kya hai?** O(1): sirf `n`, `big`, `small`, `d`, `c`, `m` aur `steps`. Koi array nahi chahiye.

**Aam galtiyan.**

- Digits `while (m > 0)` se ginna, jo shuru ke zeros kho deta hai.
- Agla value 6174 hone par rukna, jisse aakhri step gina nahi jaata.
- `do-while` use karna, jisse 6174 1 chhaapta hai.
- `c = 0` ya `m = n` sirf ek baar, `d` wale loop ke bahar, set karna.
- Har step me `big` aur `small` reset karna bhoolna.
- Galti se `small` ko 9 se 0 tak banana, jisse `small`, `big` ke barabar ho jaata hai.

> **Note:** Jaldi self-test ke liye `6174`, `7641`, `2111` aur `1000` chalao. Ye 0-step case, aakhri step ki ginti, aur shuru wala zero 2 alag tareekon se jaanchte hain.

**Dilchasp observations.**

- 3 digits ke saath yahi game 495 par khatam hota hai: jaise 532 − 235 = 297, 972 − 279 = 693, 963 − 369 = 594 aur 954 − 459 = 495.
- Same digits wali shuruaatein, jaise 3524, 2345 aur 5432, hamesha same pehla fark deti hain, 3087. Uske baad unke games same hain, isliye unhe same steps chahiye. Sirf khud 6174, 0 steps ke saath, 7641 aur 1467 se alag hai.

**Related problems.** `happy-number-steps` ek aur game hai jo ek digit step tab tak dohraata hai jab tak rukne wala value na aaye. `largest-and-smallest-digit` number ke digits ek ek karke leta hai aur unhe milata hai. `count-a-digit` ginta hai ki ek digit kitni baar aata hai, wahi andar wala loop jo humne yahan use kiya.

**Interview follow-up.** Agar 4 same digits wali shuruaatein allowed hoti, to? Tab `big − small` turant 0 hota, aur hamara loop kabhi nahi rukta. Ek surakshit program `n` ke 0 banne par bhi rukta, aur uske liye ek khaas jawab chhaapta. Achhi aadat ye hai ki har `while` loop ke liye poochho ki kaunse inputs use hamesha chalta rakh sakte hain.

**6174 tak ke steps ginne ke liye, jab tak `n` 6174 nahi hai tab tak loop chalao, 4-round digit ginti se `big` ko `d` 9 se 0 tak aur `small` ko `d` 0 se 9 tak banao, aur har poore step ke baad 1 jodo.**
