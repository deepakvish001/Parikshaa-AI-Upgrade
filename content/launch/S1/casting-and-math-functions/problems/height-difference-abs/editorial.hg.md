## Samasya

**Do players ki height `a` aur `b` cm me hai (50 ≤ a, b ≤ 250). Chhapo ki wo kitne cm ke fark par hain. Jawab kabhi negative nahi hota.**

```text
Input:  148 163
Output: 15
```

Jawab 2 numbers ke beech ki **doori** hai. Saadha subtraction sahi size deta hai, par wo negative aa sakta hai. Math function `abs` kisi bhi number ko zero se uski doori bana deta hai, isliye `abs(a − b)` hamesha fark hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `a` aur `b`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Fark kitna bada ho sakta hai? Zyada se zyada 250 − 50 = 200. Ye `int` me aaram se fit hota hai.
- Kya 2 heights barabar ho sakti hain? **Haan.** Tab jawab 0 hai.
- Kya `b` `a` se bada ho sakta hai? **Haan.** Yahi case beginners ko pakadta hai: tab `a − b` negative hota hai.
- Kya 2 players ka order maayne rakhta hai? **Nahi.** Sumit se Pardeep tak ka fark wahi hai jo Pardeep se Sumit tak.

**Output.** 0 se 200 tak ka ek poora number. Minus sign kabhi nahi.

**Process.** Measuring tape par 148 aur 163 ke beech ka fark utne cm hai jitna aap ek nishaan se doosre tak chalte ho: 15. Aap "minus 15 cm" nahi chalte. Doori ka size hota hai, disha nahi.

> **Note:** `abs(x)` `x` hai jab `x` 0 ya zyada ho, aur `−x` jab `x` negative ho. To `abs(7)` 7 hai aur `abs(−7)` bhi 7 hai. C++ me ise `#include <cstdlib>` chahiye, C me `#include <stdlib.h>`, aur Java me ye `Math.abs` hai.

## Hal tak pahuncho

Chalo kuch jodiyon ko haath se naapte hain.

**Udaharan 1:** `172 165` → `7`

Kyun ye example? Ye pehla sample hai. Pehla player lamba hai, isliye `a − b` = 7 pehle se sahi hai. Bina `abs` wala program ye test pass kar leta hai, isi liye ye galti aasaani se chhoot jaati hai.

**Udaharan 2:** `148 163` → `15`

Kyun ye example? Ye doosra sample hai. Ab doosra player lamba hai. `a − b` = −15, aur coach ki notebook me "−15 cm" likha jaata. `abs(−15)` = 15 ise theek karta hai.

**Udaharan 3:** `160 160` → `0`

Kyun ye example? Barabar heights. Fark 0 hai, aur `abs(0)` 0 hai. Koi special case nahi.

**Udaharan 4:** `50 250` → `200`

Kyun ye example? Sabse chhoti aur sabse badi height, isliye sabse bada mumkin fark. Yahan `a − b` −200 hai, jo beginner ka code sabse negative value chhaap sakta hai.

**Observations.**

- `a − b` aur `b − a` ka size hamesha same aur sign ulta hota hai. `abs` sign phenk deta hai, isliye input ka order maayne nahi rakhta.
- `abs` **difference** ke charon taraf hona chahiye, har height ke nahi. Heights pehle se positive hain, isliye `abs(a) − abs(b)` phir se bas `a − b` hai.
- Jawab poora number hai. `int` ka `abs` `int` hai, isliye koi double nahi aata.

### Brute force

0 se upar gino jab tak ek height plus ginti doosri height se na mil jaaye:

```text
d ← 0
WHILE a + d ≠ b AND b + d ≠ a:
    d ← d + 1
PRINT d
```

`148 163` ke liye ye d = 15 par rukta hai, kyunki 148 + 15 = 163. Isme loop aur 201 steps tak chahiye, par ye kabhi subtract nahi karta, isliye asli jawab ka accha check hai.

### Optimal

```text
READ a, b
diff ← a − b
gap  ← abs(diff)
PRINT gap
```

**Ek galat mod.** `a − b` chhapna. Ye pehla sample pass kar leta hai, aur lagta hai kaam ho gaya. Par doosra sample `-15` chhapta hai. −15 cm ka height fark kuch matlab nahi rakhta, aur judge ise galat maanta hai.

**Ek aur galat mod.** `abs(a) − abs(b)`. "Kahin abs lagao" wala idea sahi hai, par galat jagah par hai. `abs(148)` 148 hai aur `abs(163)` 163, isliye result abhi bhi −15 hai. Jo cheez negative ho sakti hai wo difference hai, isliye `abs` ko difference ko gherna chahiye.

**Ek chupa hua galat mod.** Python me `math.sqrt((a - b) * (a - b))`. Square karne se sign hat jaata hai, aur square root size wapas laata hai, isliye value sahi hai. Par `sqrt` double return karta hai, aur Python `15.0` chhapta hai. Judge ko `15` chahiye. Ye `abs` wali jagah tak ka lamba raasta hai, aur end me type ki problem ke saath.

> **Note:** Difference chhapne se pehle poochho: "Kya doosri value badi ho sakti hai?" Agar haan aur jawab ek doori hai, to difference ko `abs` me lapeto.

## Code likho

Submit se pehle ye check karo:

- Kya main **difference** ka `abs` leta hoon, har height ka nahi?
- Kya output poora number hai, jaise `15`, `15.0` nahi?
- C++ ya C me, kya maine `abs` ka header include kiya?
- Kya maine doosri height badi rakh kar test kiya, jaise `148 163`?
- Kya maine barabar heights test ki, jaise `160 160`?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `172 165` par dry-run karte hain.

[[visual:height-gap-dry-run]]

| Step | a | b | diff | gap |
|---|---|---|---|---|
| read | 172 | 165 | – | – |
| diff | 172 | 165 | 7 | – |
| absolute | 172 | 165 | 7 | 7 |

Phir `7` chhapta hai. Ab doosra sample kaagaz par karo: `diff` −15 hota, aur sirf `abs` wala step use 15 banata. Wahi ek step poori problem hai.

**Time complexity (samay) kya hai?** O(1). Ek subtraction, ek `abs` aur ek print. Brute force O(gap) hai, zyada se zyada 201 steps.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- `abs(a − b)` wahi hai jo `max(a, b) − min(a, b)`. Dono bade me se chhota ghatate hain. `smaller-and-larger` `min` aur `max` ko akele dikhata hai.
- S0 me −15 jaisi value bas ek number thi. Is chapter me ye ek signal hai: jab asli duniya ka koi size negative aaye, to shayad koi math function chhoot gaya hai.
- Bahut badi values ke liye, `abs` chalne se pehle hi `a − b` khud `int` ki limit paar kar sakta hai. Yahan heights zyada se zyada 250 hain, isliye ye safe hai.

**Aam galtiyan.**

- `a − b` chhapna, jo `b` bada hone par negative hai.
- `abs(a) − abs(b)`, jo positive heights ke liye abhi bhi `a − b` hai.
- Square ka `sqrt`, jo `15.0` chhapta hai.
- C++ me `#include <cstdlib>` bhoolna, jisse kuch compilers par `abs` nahi milta.

> **Note:** Pass hone wala sample saboot nahi hai. Yahan pehla sample bina `abs` ke bhi pass hota hai. Hamesha wo case try karo jisme inputs ulte order me aayein.

**Related problems.** `bus-count-ceil` ek aur ek-line formula hai jahan aasaan version ek sample pass karta hai aur doosre par fail hota hai. `smaller-and-larger` `min` aur `max` use karta hai, jo `abs` ke cousins hain.

**Interview follow-up.** Agar `a` aur `b` har ek −2 × 10^9 se 2 × 10^9 tak kahin bhi ho sakte? Tab `a − b` 4 × 10^9 tak pahunch sakta hai, jo `int` me fit nahi hota, aur `abs` ko galat value milti. Aap dono values `long long` / `long` me rakhoge aur C++ me `llabs(a - b)` loge (ya Java me `long` par `Math.abs`).

**Fark ek size hai, kabhi disha nahi: subtract karo, phir difference ko `abs` me lapeto.**
