## Samasya

**Ruksana Munnar me ek square plot me chai ki jhaadiyan lagati hai aur unhe clockwise spiral me number deti hai. Size `n` (1 ≤ n ≤ 100) ke liye 1 se `n^2` tak bhara `n × n` square chhaapo: top-left corner se shuru karo, right jao, phir neeche, phir left, phir upar, aur andar ki taraf mudte raho. Numbers ko single spaces se alag karo, bina alignment ke. Koi array use mat karo.**

```text
Input:  3
Output: 1 2 3
        8 9 4
        7 6 5
```

Array ke saath ye ek chaal hai: cells ko ek ek karke bharo aur deewaron par mudo. Uske bina hume pehle row 1 chhaapni hai, aur row 1 ko apne ant me 4 jaise numbers pehle se chahiye. Isliye hum chaal ko palat dete hain aur pichhle 2 problems wala sawaal poochhte hain: **cell `(i, j)` me kaunsa number baithta hai?** Jawab 3 kadamon ka ek formula hai.

## Samasya samjho

**Input.** Ek poora number `n`. Ye aapke liye pehle se padha hua hai.

- Kitne numbers? `n^2`, 1 se `n^2` tak har ek bilkul ek baar.
- Wo kahan se shuru hote hain? 1 top-left corner me hai, aur 2 uske right me.
- Spiral kis taraf mudta hai? Clockwise: upar ke saath right, right side par neeche, neeche ke saath left, left side par upar, phir agli ring me.
- Wo kahan khatam hota hai? Odd `n` me `n^2` centre me hai. Even `n` me wo beech se theek neeche aur left hai, jaise `n = 4` me 16.
- Kya columns seedh me hain? Nahi. Har number waise hi likho, 2 numbers ke beech ek space ke saath.

**Output.** `n` numbers ki `n` rows.

> **Note:** Spiral rings se bana hai, `concentric-number-square` jaisa. Bahar wali ring pehle bharti hai, poora chakkar, phir agli ring, aur aise hi aage. Yahi baat formula ki chaabi hai.

## Hal tak pahuncho

**Kadam 1: ring.** Cell `(i, j)` ring `k = min(i, j, n + 1 − i, n + 1 − j)` par hai, bilkul ring square jaisa. Ring `k` row aur column `lo = k` se row aur column `hi = n + 1 − k` tak chalti hai.

**Kadam 2: ring kahan se shuru hoti hai.** Ring `k`, side `m = n − 2(k − 1)` wale square ka border hai. Usse bahar ki har ring pehle se bhari hai. Wo bahar ki rings bade square ke saare cells rakhti hain, sirf side `m` wale andar ke square ko chhod kar, yaani `n^2 − m^2` cells. Isliye ring `k` number `s = n^2 − m^2 + 1` se shuru hoti hai, apne top-left corner `(lo, lo)` par.

**Kadam 3: ring par jagah.** Ring ki 4 sides hain, har ek `m − 1` kadam ki, kyunki corners baante jaate hain. Unhe kram se chalo:

| side | cells | value |
|---|---|---|
| upar, right jaate hue | `i = lo` | `s + (j − lo)` |
| right, neeche jaate hue | `j = hi` | `s + (m − 1) + (i − lo)` |
| neeche, left jaate hue | `i = hi` | `s + 2(m − 1) + (hi − j)` |
| left, upar jaate hue | `j = lo` | `s + 3(m − 1) + (hi − i)` |

Sides ko bilkul isi kram me jaancho. Ek corner 2 sides ka hota hai, aur jo pehla test match karta hai wahi use sahi number deta hai.

`n = 4` par jaancho. Ring 1 me `m = 4` aur `s = 1`: upar 1 se 4, right side 5 se 7, neeche 8 se 10, aur left side 11 aur 12. Ring 2 me `m = 2` aur `s = 16 − 4 + 1 = 13`: upar 13 aur 14, cell `(3, 3)` me 15, aur cell `(3, 2)` me 16.

**Udaharan 1:** `n = 3` se `1 2 3`, `8 9 4`, `7 6 5` aata hai

Kyun ye example? Ye pehla sample hai. Centre `m = 1` wali ek ring hai, aur upar wala formula wahan `s = 9 − 1 + 1 = 9` deta hai.

**Udaharan 2:** `n = 5` se doosri ring 17 se shuru hoti hai

Kyun ye example? Ye doosra sample hai. Ye `s = 25 − 9 + 1 = 17` jaanchta hai, taaki ring ki shuruaat ek se na khiske.

**Udaharan 3:** `n = 2` se `1 2` aur `4 3` aata hai

Kyun ye example? Iski neeche wali row right se left chalti hai. Jo program neeche wali side ko left se right ginta hai, wo yahan `3 4` chhaapta hai.

**Udaharan 4:** `n = 4` se statement wali picture aati hai

Kyun ye example? Isme 2 poori rings hain aur even size hai, isliye 16 bilkul centre me nahi hai.

**Observations.**

- Pehli row hamesha 1 se `n` hai, aur aakhri column hamesha `n + 1` se `2n − 1` tak aage badhta hai.
- `m > 1` par ring `k` me `m^2 − (m − 2)^2 = 4(m − 1)` numbers hain.
- Sabse bada number `n^2 = 10000` hai, jo `int` me aaraam se aa jaata hai.

### Brute force

Grid par sach me spiral chalo. Top-left corner se right ki taraf shuru karo. Har cell me agla number rakho. Jab agla cell grid ke bahar ho ya pehle se bhara ho, clockwise mudo. Ant me grid chhaapo.

```text
READ n
grid ← n × n cells, all 0
(i, j) ← top-left corner, direction ← right
FOR v FROM 1 TO n^2:
    grid[i][j] ← v
    IF the next cell in this direction is outside or filled THEN turn clockwise
    move 1 step
PRINT the grid row by row
```

Ye sahi hai aur zyada tar log spiral ke baare me pehle aise hi sochte hain. Par isme `n^2` cells ka grid chahiye, jo ek array hai, aur arrays abhi aaye nahi hain.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        k ← min(i, j, n + 1 − i, n + 1 − j)
        lo ← k;  hi ← n + 1 − k;  m ← n − 2(k − 1)
        s ← n^2 − m^2 + 1
        IF i = lo THEN v ← s + (j − lo)
        ELSE IF j = hi THEN v ← s + (m − 1) + (i − lo)
        ELSE IF i = hi THEN v ← s + 2(m − 1) + (hi − j)
        ELSE v ← s + 3(m − 1) + (hi − i)
        PRINT v, with a space before it if j > 1
    PRINT a line break
```

**Ek galat mod: ring `n^2 − m^2` se shuru.** "Ring se pehle `n^2 − m^2` cells hain" sahi hai, par ring ka pehla number uske baad wala hai. `+ 1` ke bina top-left corner me 0 aata hai aur har number 1 chhota ho jaata hai.

**Ek aur galat mod: pehle neeche jaana.** Agar tum left side pehle jaancho aur uspar neeche gino, to spiral counter-clockwise mudta hai. Tab `n = 3` ke liye pehli row 1, 2, 3 ki jagah 1, 8, 7 hoti hai. Statement kehta hai pehle right.

> **Note:** Neeche aur left wali sides **ulta** ginti hain: `hi − j` aur `hi − i`. Neeche spiral left chalta hai, isliye `j` chhota hone par values badhti hain.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `k` 4 dooriyon ka minimum hai, `n + 1 − i` aur `n + 1 − j` ke saath?
- Kya `m = n − 2(k − 1)` aur `s = n^2 − m^2 + 1` hai?
- Kya sides upar, right, neeche, left ke kram me jaanchi jaati hain?
- Kya neeche aur left wali sides ulta ginti hain?
- Kya 2 numbers ke beech ek space hai, aur koi padding nahi?
- `n = 2` ke liye kya aap `1 2` aur `4 3` chhaapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code ka dry run karte hain.

[[visual:spiral-dry-run]]

| cell | k | m | s | side | value |
|---|---|---|---|---|---|
| (1, 3) | 1 | 3 | 1 | upar | 1 + 2 = 3 |
| (2, 3) | 1 | 3 | 1 | right | 1 + 2 + 1 = 4 |
| (3, 1) | 1 | 3 | 1 | neeche | 1 + 4 + 2 = 7 |
| (2, 1) | 1 | 3 | 1 | left | 1 + 6 + 1 = 8 |
| (2, 2) | 2 | 1 | 9 | upar | 9 + 0 = 9 |

Har cell wahi kuch kadam leta hai, isliye rows kram se aati hain, upar se neeche.

**Time complexity (samay) kya hai?** `n^2` cells me se har ek ko tay ginti ke kadam chahiye, isliye ye O(n^2) hai. Brute force bhi O(n^2) hai, par wo grid ke liye O(n^2) memory use karta hai.

**Space complexity kya hai?** O(1) extra: formula ko har cell par bas kuch numbers chahiye.

> **Note:** Ye chapter ka sabse gehra pattern idea hai. Jab picture ko **chalna** aasan ho par row dar row chhaapna mushkil, to har cell ka formula dhoondo. Pehle jo aaya use gino, phir jagah jodo.

**Aam galtiyan.**

- `s` me `+ 1` bhoolna, jisse spiral 0 se shuru hota hai.
- Neeche wali side ko left se right ginna.
- Sides ko alag kram me jaanchna, jisse corner ko galat side ka number milta hai.
- Counter-clockwise spiral, pehle left side par neeche chalne se.
- Extra spaces se numbers ko seedh me laana.

**Related problems.** `concentric-number-square` kadam 1 me use hone wala ring number `k` deta hai. `hollow-diamond-outline` bhi corners aur nok ka dhyaan se khayal rakhta hai. `zigzag-wave-stars` doosra stretch problem hai: wahan column row tay karta hai.

**Interview follow-up.** Wo spiral kaise chhaapoge jo centre se shuru ho kar bahar badhe, taaki `n^2` top-left par ho? Tab har cell me `n^2 + 1 − v` hota hai, jahan `v` is problem me uska number hai. Chaal ki disha bhi palat jaati hai, jo tumhari samajh ki achhi jaanch hai.

**Ring `k` dhoondo, use `s = n^2 − m^2 + 1` se shuru karo, aur ring par cell ki jagah jodo, side dar side upar, right, neeche, left ke kram me.**
