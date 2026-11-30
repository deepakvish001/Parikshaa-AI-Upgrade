## Samasya

**Gloria Ma'am ke paas `T` classes ke marks hain (1 ≤ T ≤ 10^4). Class `i` me `n` students hain (1 ≤ n ≤ 2 × 10^5) aur ek pass mark `p` hai (0 ≤ p ≤ 100). Har mark 0 se 100 tak hai. Saari classes ke `n` ka sum zyada se zyada 2 × 10^5 hai. Har class ke liye chhapo ki kitne students ko kam se kam `p` marks mile.**

```text
Input:  3
        5 40
        35 40 72 18 90
        3 50
        50 49 51
        4 33
        10 20 30 32
Output: 3
        2
        0
```

Ye case loop ke andar ek counting loop hai. Do cheezein tay karti hain ki ye sahi hai: counter har class ke liye 0 se shuru ho, aur "kam se kam `p`" ka matlab `>=` hai, `>` nahi.

## Samasya samjho

**Input.** Line 1 me `T` hai. Har class 2 lines leti hai: ek me `n` aur `p`, aur ek me `n` marks. Starter khaali hai, isliye sab kuch aap padhte ho.

- Kya bilkul `p` marks wala student paas hota hai? **Haan.** "Kam se kam `p`" me `p` khud shaamil hai. Pehli class me `p = 40` ke saath mark 40 paas hai.
- Kya jawab 0 ho sakta hai? **Haan.** Teesri class me koi 33 tak nahi pahunchta.
- Kya jawab `n` ho sakta hai? **Haan.** `p = 0` par har student paas hai, kyunki har mark kam se kam 0 hai.
- Kya count 2^31 − 1 ke paar ja sakta hai? **Nahi.** Ye zyada se zyada `n` hai, jo zyada se zyada 2 × 10^5 hai. `int` kaafi hai.
- Kya har class ka apna `p` hai? **Haan.** Har class ke liye use naya padho.

**Output.** `T` lines; line `i` class `i` ke paas hue students ki ginti hai.

> **Note:** Statement ke words dhyaan se padho. "Kam se kam `p`" matlab `x >= p`. "`p` se zyada" hota `x > p`. Ek character har us student ka jawab tay karta hai jiska mark bilkul `p` hai.

## Hal tak pahuncho

Ek class ke liye: `passed = 0` rakho, har mark `x` padho, aur jab `x >= p` ho to `passed` me 1 jodo. Class ke baad `passed` chhapo. Ise `T` loop me rakho, aur `passed` ko us loop ke andar naya variable banao, taaki har class ki shuruaat me wo 0 ho.

**Udaharan 1:** `p = 40`, marks `35 40 72 18 90` → `3`

Kyun ye example? Ye pehle sample ki pehli class hai. Marks 40, 72 aur 90 paas hain. 40 bilkul pass mark hai, isliye `>` wala code `2` deta hai.

**Udaharan 2:** `p = 50`, marks `50 49 51` → `2`, phir `p = 33`, marks `10 20 30 32` → `0`

Kyun ye example? Ye pehle sample ki agli 2 classes hain. Agar `passed` reset nahi hota, to class 2, 3 + 2 = `5` chhaapti hai, aur class 3 `0` ki jagah phir `5`.

**Udaharan 3:** `p = 0`, marks `0 0 5 100` → `4`, phir `p = 100`, marks `100 99` → `1`

Kyun ye example? Ye doosra sample hai, `p` ke dono kinaron ke saath. `p = 0` par sab paas hain, 0 bhi. `p = 100` par sirf poora 100 paas hai. `>` wala code yahan `2` aur `0` chhaapta hai.

| Class | p | Marks | `>=` count | `>` count | Reset nahi |
|---|---|---|---|---|---|
| 1 | 40 | 35 40 72 18 90 | 3 | 2 | 3 |
| 2 | 50 | 50 49 51 | 2 | 1 | 5 |
| 3 | 33 | 10 20 30 32 | 0 | 0 | 5 |

**Observations.**

- `>` se aaya galat count tabhi dikhta hai jab koi mark bilkul `p` ho. Tests me aise marks chahiye.
- Missing reset sirf class 2 se dikhta hai, aur sabse achhe se tab jab baad ki class me kam paas hon.
- Har mark ek baar dekha jaata hai, to kaam `n` ka sum hai, plus `T`.

### Brute force

Class ke har mark ko ek list me rakho, aur ulti taraf se gino: **fail** hue students gino (`x < p`), aur `n` me se use ghata kar chhapo.

```text
READ T
REPEAT T TIMES:
    READ n, p
    READ the n marks into a list
    failed ← 0
    FOR each mark m in the list:
        IF m < p THEN failed ← failed + 1
    PRINT n − failed
```

Ye achha check hai, kyunki test `m < p` bilkul `m >= p` ka ulta hai. Par ye bina wajah poori class store karta hai.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n, p
    passed ← 0              (a fresh counter for this class)
    REPEAT n TIMES:
        READ x
        IF x >= p THEN passed ← passed + 1
    PRINT passed
```

**Ek galat mod: `while (t--)` loop ke upar `int passed = 0;`.** Class 1 sahi hai. Phir counter chalta rehta hai: pehla sample `3 5 5` chhaapta hai. Ye lesson wala reset bug hai.

**Ek aur galat mod: `if (x > p)`.** Baaki sab sahi hai, par bilkul `p` marks wala har student fail ho jaata hai. Pehla sample `2 1 0` chhaapta hai.

> **Note:** `x >= p` ka ulta `x < p` hai, `x <= p` nahi. Jab aap condition ulti karte ho, to "barabar" wala hissa doosri taraf chala jaata hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `passed` `T` loop ke andar `= 0` ke saath declare hai?
- Kya aap har class ke liye, loop ke andar, `p` padhte ho?
- Kya test `x >= p` hai?
- Kya andar wala loop class ke saare `n` marks padhta hai?
- Kya har class ki bilkul ek output line hai?
- Kya samples `3 2 0` aur `4 1` chhaapte hain, har line me ek?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:pass-count-dry-run]]

| tc | n | p | Paas hone wale marks | passed |
|---|---|---|---|---|
| 1 | 5 | 40 | 40, 72, 90 | 3 |
| 2 | 3 | 50 | 50, 51 | 2 |
| 3 | 4 | 33 | koi nahi | 0 |

Har row `passed = 0` se shuru hoti hai, aur har class apna `p` padhti hai.

**Time complexity (samay) kya hai?** O(T + sum of n): har mark ek baar padha aur compare kiya jaata hai. Ye zyada se zyada lagbhag 2.1 × 10^5 steps hain. Brute force ka time wahi hai par list ke liye O(n) memory.

**Space complexity kya hai?** Optimal code ke liye O(1).

**Interesting observations.**

- Fail hue students ki ginti `n - passed` hai. Ye aapko muft me milti hai.
- Kyunki marks sirf 0 se 100 tak hain, 2 × 10^5 students ki class me bahut se marks barabar hote hain. `p` ke barabar bahut se marks wale tests `>` bug ko jaldi pakadte hain.

**Common mistakes.**

- Counter ko case loop ke upar declare karna.
- `>=` ki jagah `>`.
- `p` ko loop se pehle ek baar padhna aur har class ke liye use karna.
- Andar wale loop me chhaapna.

> **Note:** Counting problem ke achhe hand test me 2 classes hon, `p` ke barabar ek mark ho, aur doosri class me pehli se kam paas hon.

**Related problems.** `pass-or-fail-mark` ek student ke liye pass ya fail tay karti hai. `t-cases-sum-of-list` isi tarah har case me total reset karti hai. `t-cases-first-bad-reading` bhi har case me list padhti hai, par uska jawab ek position hai.

**Interview follow-up.** Agar har class ko sabse zyada mark bhi chahiye to? Ek doosra per-case variable, `best`, `passed` ke paas loop ke andar declare karo. Use class ke pehle mark se ya -1 se shuru karo, kyunki marks kabhi negative nahi hote, aur har mark par update karo. Tab dono jawab ek hi pass se nikal aate hain.

**Counter ko case loop ke andar declare karo, har class ke liye `p` padho, aur `x >= p` se gino.**
