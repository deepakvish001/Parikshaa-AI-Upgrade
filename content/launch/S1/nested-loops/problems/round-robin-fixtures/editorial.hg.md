## Samasya

**`n` teams hain (2 ≤ n ≤ 200). Har match `i vs j` ko `i < j` ke saath kram se chhapo, phir ginti. Phir team `k` hat jaati hai: list phir se chhapo, team `k` ke kisi bhi match ke bina, phir nayi ginti.**

```text
Input:  4 3
Output: 1 vs 2
        1 vs 3
        1 vs 4
        2 vs 3
        2 vs 4
        3 vs 4
        6
        1 vs 2
        1 vs 4
        2 vs 4
        3
```

Pehla hissa lesson wala pairs ka triangle hai, gina nahi balki chhapa hua. Doosra hissa wahi loops ek `continue` ke saath chalata hai. Jaal chhote par asli hain: team `k` match ki kisi bhi taraf ho sakti hai, aur doosri ginti 0 se shuru honi chahiye.

## Samasya samjho

**Input.** 2 poore numbers `n` aur `k`, aapke liye pehle se padhe hue.

Round robin ka matlab hai har team har doosri team se ek baar milti hai. 4 teams ke saath team 1, 2, 3 aur 4 se khelti hai, team 2, 3 aur 4 se khelti hai (1 se wo mil chuki), aur team 3, 4 se khelti hai. Ye `3 + 2 + 1 = 6` matches hain.

- `i < j` kyun? Kyunki `1 vs 2` aur `2 vs 1` ek hi match hai. Chhota number pehle likhne se har match ek baar chhapta hai.
- "Kram se" ka matlab kya? Pehli team se sorted, phir doosri se. Triangle loops bina extra kaam ke bilkul yahi kram banate hain.
- Match kab cancel hota hai? Jab team `k` usme ho: `i` ki tarah (jaise `k = 3` ke liye `3 vs 4`) **ya** `j` ki tarah (jaise `1 vs 3`).

**Output.** Pehli list, uski ginti, doosri list, uski ginti. Jab doosri list khaali ho, to uske liye sirf uski ginti `0` chhapti hai.

> **Note:** 2 gintiyon ke formulas hain: shuru me `n(n − 1)/2` matches, aur ek team ke hatne ke baad `(n − 1)(n − 2)/2`, kyunki tab league me `n − 1` teams hain. `n = 4` ke liye: 6 aur 3. Apne counters check karne ke liye inhe use karo.

## Hal tak pahuncho

Pehla hissa lesson ka triangle loop hai, andar ek print ke saath:

- `i = 1`: `j = 2, 3, 4`, to `1 vs 2`, `1 vs 3`, `1 vs 4`.
- `i = 2`: `j = 3, 4`, to `2 vs 3`, `2 vs 4`.
- `i = 3`: `j = 4`, to `3 vs 4`.
- `i = 4`: `j` 5 se shuru hota, to kuch nahi.

Doosre hisse ke liye wahi loops chalao, aur andar sabse pehle match chhod do agar team `k` kisi bhi taraf ho. `continue` agle `j` par kood jaata hai, to na kuch chhapta hai na kuch ginta hai.

**Udaharan 1:** `4 3` → 6 matches, phir 3

Kyun ye example? Ye pehla sample hai. Team 3 `1 vs 3` aur `2 vs 3` me doosri team hai, aur `3 vs 4` me pehli team. Dono tarah ka skip chahiye.

**Udaharan 2:** `2 1` → `1 vs 2`, `1`, `0`

Kyun ye example? Ye doosra sample hai. Akela match cancel ho jaata hai, to doosri list khaali hai. Program ko phir bhi ginti 0 chhapni hai.

**Udaharan 3:** `5 5` → 10 matches, phir 6

Kyun ye example? Team 5 aakhri team hai, to wo hamesha doosri team hai. Jo program sirf `i == k` check karta hai, wo yahan kuch cancel nahi karta aur saare 10 matches phir chhapta hai.

**Udaharan 4:** `5 1` → 10 matches, phir 6

Kyun ye example? Team 1 hamesha pehli team hai. Yahan akela `i == k` sanyog se chal jaata hai, isiliye tests me bada `k` bhi chahiye.

| n k | Pehli ginti | k wale matches | Doosri ginti |
|---|---|---|---|
| 4 3 | 6 | 1 vs 3, 2 vs 3, 3 vs 4 | 3 |
| 2 1 | 1 | 1 vs 2 | 0 |
| 5 5 | 10 | 4 matches, k hamesha doosri | 6 |
| 5 1 | 10 | 4 matches, k hamesha pehli | 6 |

**Observations.**

- Team `k`, `n − 1` matches khelti hai: unme se `k − 1` doosri team ki tarah (1 se `k − 1` ke khilaaf) aur `n − k` pehli team ki tarah.
- To akela `i == k`, `k − 1` matches chhod deta hai. Ye sirf `k = 1` ke liye sahi hai.
- `n = 200` ke liye output me lagbhag 39700 lines hain, 0.5 MB se kam. Chhapna hi main kharcha hai.

### Brute force

Saare `n × n` ordered slots par ek flat loop chalao. Slot number `idx` ka matlab `a = idx / n + 1` aur `b = idx % n + 1` hai. Sirf `a < b` rakho. Phir yahi karo aur `a == k` ya `b == k` wale slots bhi hatao. 2 gintiyan formulas se lo.

```text
READ n, k
FOR idx FROM 0 TO n × n − 1:
    a ← idx / n + 1, b ← idx MOD n + 1
    IF a < b THEN PRINT a "vs" b
PRINT n × (n − 1) / 2
FOR idx FROM 0 TO n × n − 1:
    a ← idx / n + 1, b ← idx MOD n + 1
    IF a < b AND a ≠ k AND b ≠ k THEN PRINT a "vs" b
PRINT (n − 1) × (n − 2) / 2
```

Ye achha check hai, kyunki isme na nested loop hai na counter, phir bhi slots usi kram me aate hain. Ye lagbhag 2 guna kaam karta hai, jo phir bhi bahut chhota hai.

### Optimal

```text
READ n, k
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        PRINT i "vs" j
        total ← total + 1
PRINT total
left ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        IF i = k OR j = k THEN CONTINUE
        PRINT i "vs" j
        left ← left + 1
PRINT left
```

`continue` andar wale loop me hai, to wo ek match chhodkar agle `j` par jaata hai. Wo row nahi chhodta.

**Ek galat mod: `if (i == k) continue;`.** Ye "team k ki row chhodo" jaisa lagta hai. Par `k` ki row me sirf bade teams ke khilaaf uske matches hain. Chhoti teams ke khilaaf uske matches doosri rows me `j` ki tarah baithe hain. `4 3` ke liye program phir bhi `1 vs 3` aur `2 vs 3` chhapta hai.

**Ek aur galat mod: `total` phir se chhapna.** Doosri list ke baad jo variable pehle se hai use chhap dena aasaan hai. Par `total` ab bhi cancel hue matches ginta hai. Doosre loops se pehle 0 set kiya naya counter `left` ise theek karta hai. `total` ko dobara use karke usme jodna bhi galat hai: `4 3` ke liye ye `6 + 3 = 9` deta hai.

> **Note:** Yahan `break` galat hoga. Wo team `k` wale pehle match par poori row chhod dega, to `4 3` ke liye `1 vs 3` ke baad `1 vs 4` kho jaayega. Ek item chhodne ke liye `continue` use karo.

## Code likho

Submit karne se pehle ye check karo:

- Kya dono hisson me `j`, `i + 1` se shuru hota hai?
- Kya har match `i vs j` ki tarah chhapta hai, single spaces aur chhote `vs` ke saath?
- Kya skip test `i == k || j == k` hai, dono taraf ke saath?
- Kya ye `continue` hai, `break` nahi?
- Kya `left` ek naya counter hai jo doosre hisse se pehle 0 set hota hai?
- Kya `4 3` aur `2 1` bilkul sample outputs chhapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `4 3` par code ka dry run karte hain.

[[visual:fixtures-dry-run]]

| Match | Pehla hissa | Doosra hissa (k = 3) |
|---|---|---|
| 1 vs 2 | chhapo, total 1 | chhapo, left 1 |
| 1 vs 3 | chhapo, total 2 | chhodo, j hi k hai |
| 1 vs 4 | chhapo, total 3 | chhapo, left 2 |
| 2 vs 3 | chhapo, total 4 | chhodo, j hi k hai |
| 2 vs 4 | chhapo, total 5 | chhapo, left 3 |
| 3 vs 4 | chhapo, total 6 | chhodo, i hi k hai |

Program 6 matches, `6`, rakhe gaye 3 matches aur `3` chhapta hai.

**Time complexity (samay) kya hai?** Har hissa `n(n − 1)/2` pairs par jaata hai, to kaam O(n²) hai. `n = 200` ke liye ye lagbhag 2 × 19900 steps hain, plus lines chhapna. Humein O(n²) lines waise bhi chhapni hain, to koi tareeka isse tez nahi ho sakta.

**Space complexity kya hai?** Output ke alawa O(1): bas `n`, `k`, `i`, `j` aur 2 counters.

**Dilchasp observations.**

- Doosri ginti kabhi `k` par nirbhar nahi karti: jo bhi team hatti hai wo apne saath `n − 1` matches le jaati hai.
- Har list ki lines `n²` ki tarah badhti hain. `n` ko double karne se output lagbhag 4 guna lamba hota hai.

**Aam galtiyan.**

- Sirf `i == k` par skip karna, to chhoti teams ke khilaaf `k` ke matches reh jaate hain.
- Doosri ginti ki jagah purana `total` chhapna, ya usme jodna.
- `continue` ki jagah `break`, jo row ka baaki hissa gira deta hai.
- `j` ko 1 se shuru karna, jo `2 vs 1` aur `1 vs 1` chhapta hai.
- `VS` ya `vs.` likhna, jo exact checker nahi maanega.

> **Note:** Jab program 2 sections chhapta hai, to har section ko apna counter do, aur use us section se theek pehle 0 set karo. Tab ek hisse ka bug doosre me nahi rista.

**Related problems.** `coprime-pairs-count` har pair par ek baar jaane ke liye yahi `j = i + 1` triangle use karta hai. `handshakes-big` wahi `n(n − 1)/2` pairs formula se ginta hai.

**Interview follow-up.** League ko rounds me kaise plan karoge, taaki har team ek din me zyada se zyada ek baar khele? Ye scheduling problem hai: even `n` ke saath team 1 ko tay rakho aur baaki ko ghumao, jisse `n − 1` rounds milte hain, har ek me `n / 2` matches.

**`j` ko `i + 1` se chalakar pairs chhapo, `i == k || j == k` hone par `continue` se match chhodo, aur doosri list ko naye counter me gino.**
