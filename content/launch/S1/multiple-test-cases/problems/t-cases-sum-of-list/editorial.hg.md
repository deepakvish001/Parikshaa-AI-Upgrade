## Samasya

**Sheetal ke paas `T` dinon ki account book hai (1 ≤ T ≤ 10^4). Din `i` me `n` amounts hain (1 ≤ n ≤ 2 × 10^5), har ek −10^9 se 10^9 tak: sale positive hai aur refund negative. Saari `n` values ka sum zyada se zyada 2 × 10^5 hai. Har din ke liye uske amounts ka sum apni line me chhapo.**

```text
Input:  3
        3
        500 -200 1000
        2
        70 30
        1
        -45
Output: 1300
        100
        -45
```

Ab har case ki apni list hai. Isse is chapter ka sabse common bug aata hai: aisa total jo naya case shuru hone par wapas 0 nahi hota.

## Samasya samjho

**Input.** Line 1 me `T` hai. Phir har din 2 lines leta hai: ek me `n`, aur ek me `n` amounts. Starter khaali hai, isliye sab kuch aap padhte ho.

- Kya kisi din ka total negative ho sakta hai? **Haan.** Jis din sales se zyada refunds hon, wo 0 se neeche khatam hota hai. Pehle sample ka teesra din sirf `-45` hai.
- Kya kisi din ka total 2^31 − 1 ke paar ja sakta hai? **Haan.** 10^9 ke 2 × 10^5 amounts milkar 2 × 10^14 bante hain. Isliye total ko 64 bits chahiye. Akela ek amount `int` me aa jaata hai.
- "Saare dinon ke `n` ka sum zyada se zyada 2 × 10^5 hai" ka matlab kya hai? **Poore input** me zyada se zyada 2 × 10^5 amounts hain. Ye ek bahut bada din ho sakta hai ya 10^4 chhote din, par kabhi 10^4 bade din nahi.
- Kya har din alag hai? **Haan.** Din 2 ke jawab me din 1 ka kuch nahi aana chahiye.

**Output.** `T` lines; line `i` din `i` ka total hai.

> **Note:** Sum-of-`n` wali line poori file ke baare me ek vaada hai. Ye batati hai ki har number ek baar padhna kaafi fast hai. Ek din ka loop us din ke liye `n` baar chalna chahiye, kabhi bhi bounds ke sabse bade `n` tak nahi.

## Hal tak pahuncho

Ek din ke liye ye loops chapter ka running total hai: `total = 0` se shuru karo, `n` numbers padho, aur har ek jodo. Ise `T` loop ke andar rakho. Ek naya rule: `total = 0` **har din ki shuruaat me** hona chahiye, bahar wale loop ke andar. Pakka karne ka aasaan tareeka hai `total` ko wahin declare karna, loop ke upar nahi.

**Udaharan 1:** din `500 -200 1000`, `70 30`, `-45` → `1300`, `100`, `-45`

Kyun ye example? Ye pehla sample hai. Agar `total` loop se pehle ek baar banta hai, to din 1 phir bhi sahi hai (`1300`). Par din 2 tab `1400` chhaapta hai aur din 3 `1355`. Ek din wala sample ye bug kabhi nahi dikha sakta.

**Udaharan 2:** din `1000000000 1000000000 1000000000` aur `-1000000000 -1000000000` → `3000000000` aur `-2000000000`

Kyun ye example? Ye doosra sample hai. Pehla total 2^31 − 1 se zyada hai, isliye `int` total ghoom kar `-1294967296` ban jaata hai. Doosra total, −2000000000, abhi bhi `int` me aata hai, isliye sirf pehli line galat hoti hai.

**Udaharan 3:** ek din `n = 4` ke saath: `5 -5 5 -5` → `0`

Kyun ye example? Sales aur refunds ek doosre ko cancel kar dete hain. Jawab 0 ek normal jawab hai, "koi jawab nahi" nahi, aur use bhi chhapna hai.

| Din | Amounts | Sahi total | Reset nahi hua total |
|---|---|---|---|
| 1 | 500 -200 1000 | 1300 | 1300 |
| 2 | 70 30 | 100 | 1400 |
| 3 | -45 | -45 | 1355 |

**Observations.**

- Aakhri column ka bug din 2 se badhta hai. Din 1 par ye kabhi nahi dikhta.
- Ek din ke saare amounts ek line me hain, par `cin >> x` aur `In` class ko lines ki parwaah nahi. Wo agla number padhte hain jahan bhi wo ho.
- Poora kaam poore input ke amounts ki ginti hai, zyada se zyada 2 × 10^5, plus `T`.

### Brute force

Input line by line padho. Har din ke liye amounts wali line ko list me todo aur language ko list jodne do (Python ka `sum`).

```text
READ T
REPEAT T TIMES:
    READ the line with n
    READ the next line and split it into a list of n numbers
    PRINT the sum of the list
```

Ye sahi hai, aur list har din nayi banti hai, isliye reset bug nahi hai. Par ye poora din memory me rakhta hai, aur is baat par tika hai ki har din bilkul ek line me ho.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n
    total ← 0               (64-bit, a fresh one for this day)
    REPEAT n TIMES:
        READ x
        total ← total + x
    PRINT total
```

**Ek galat mod: `while (t--)` loop ke upar `long long total = 0;`.** Ye compile hota hai, aur ek din wale har test me paas hota hai. Din 2 se, har jawab me pichhle saare din bhi jud jaate hain. Ye bilkul lesson ka "test 1 par sahi, test 2 par galat" wala bug hai.

**Ek aur galat mod: loop ke andar `int total = 0;`.** Ab reset sahi hai, par 10^9 ke 3 amounts hi 2^31 − 1 paar kar dete hain. Doosra sample line 1 par `-1294967296` chhaapta hai.

> **Note:** Har variable ke liye poochho: "ye ek case ka hai, ya poore program ka?" `t` program ka hai. `n`, `x` aur `total` ek case ke hain, isliye wo case loop ke andar declare hote hain.

## Code likho

Submit karne se pehle ye check karo:

- Kya `total` `T` loop ke andar `= 0` ke saath declare hai?
- Kya `total` 64-bit hai (`long long`, `long`)? C me, kya aap use `%lld` se chhaapte ho?
- Kya andar wala loop is din ke `n` se, `n` baar chalta hai?
- Kya har din ki bilkul ek output line hai, jo us din ke andar wale loop ke baad chhapti hai?
- Kya aapne 2 ya zyada dinon ke saath test kiya, jaise pehle sample me?
- Kya samples `1300 100 -45` aur `3000000000 -2000000000` chhaapte hain, har line me ek?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:day-total-dry-run]]

| tc | n | Padhe gaye x | Baad me total |
|---|---|---|---|
| 1 | 3 | 500, -200, 1000 | 1300 |
| 2 | 2 | 70, 30 | 100 |
| 3 | 1 | -45 | -45 |

Har row ki shuruaat me `total` phir se 0 hai. Poori baat yahi hai.

**Time complexity (samay) kya hai?** O(T + sum of n): har amount ek baar padha aur joda jaata hai, aur har din chhapne ke liye ek step aur leta hai. Bounds ke saath ye zyada se zyada lagbhag 2.1 × 10^5 steps hain. Brute force ka time bhi wahi hai par wo 2 × 10^5 tak numbers ek list me rakhta hai.

**Space complexity kya hai?** Optimal code ke liye O(1): ek `total`, ek `x`, ek `n`.

**Interesting observations.**

- Agar statement me sum-of-`n` line na hoti, to `T = 10^4` din, har ek `n = 2 × 10^5` ke saath, matlab 2 × 10^9 numbers, jo time me padhne ke liye bahut zyada hain. Yahi vaada simple loop ko kaafi fast banata hai.
- Negative total apne minus sign ke saath chhapta hai. Kuch special nahi karna.

**Common mistakes.**

- `total` ko case loop ke upar declare karna.
- `total` ko `int` me rakhna.
- Total ko andar wale loop me chhaapna, jisse ek din ki 1 ki jagah `n` lines banti hain.
- Sirf 1 din wale input se test karna.

> **Note:** Jab aap multi-case program haath se test karo, hamesha kam se kam 2 cases lo, aur doosra jawab pehle se chhota rakho. Tab missing reset turant dikhta hai.

**Related problems.** `running-total-print` loops chapter ka ek list wala running total hai. `t-cases-count-passes` isi tarah har case me ek counter reset karti hai. `t-cases-rectangle-area` har case me ek product wala simple `T` shape hai.

**Interview follow-up.** Agar aapko har amount ke baad running total chhapna ho, sirf har din ke end me nahi, to? Tab print andar wale loop me chala jaata hai, aur output me `sum of n` lines hoti hain. Ye 2 × 10^5 lines tak hai, isliye fast output (`"\n"`, `endl` nahi) maayne rakhne lagta hai.

**Har din ka `total` case loop ke andar declare karo, use 0 se shuru karo, 64 bits me rakho, aur kam se kam 2 cases se test karo.**
