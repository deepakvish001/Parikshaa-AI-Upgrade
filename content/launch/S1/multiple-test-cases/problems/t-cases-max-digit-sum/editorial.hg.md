## Samasya

**Nirali card game ke `T` rounds chalati hai (1 ≤ T ≤ 10^4). Round `i` me `n` cards hain (1 ≤ n ≤ 10^5), har ek par 1 se 10^18 tak ka number. Saare rounds ke `n` ka sum zyada se zyada 10^5 hai. Card ka score uske digits ka sum hai. Har round ke liye best score chhapo.**

```text
Input:  3
        3
        19 505 1000
        2
        99 18
        2
        7 30
Output: 10
        18
        7
```

Ye problem 3 loops ek ke upar ek rakhti hai: case loop, cards ka loop, aur ek card ka digit loop. Har loop ka apna variable hai jise naye se shuru hona hai: har round ke liye `best`, aur har card ke liye `s`.

## Samasya samjho

**Input.** Line 1 me `T` hai. Har round 2 lines leta hai: ek me `n`, aur ek me `n` card numbers. Starter khaali hai, isliye sab kuch aap padhte ho.

- Card number kitna bada ho sakta hai? 10^18 tak. Iske liye `long long` (C, C++) ya `long` (Java) chahiye. `int` ise padh bhi nahi sakta.
- Score kitna bada ho sakta hai? Ek card me zyada se zyada 19 digits ho sakte hain, par 19 digits wala sirf ek card hai, 10^18 khud, jiska score 1 hai. Sabse achha 18 nines hai: 999999999999999999, score 9 × 18 = 162. To score aaram se `int` me aata hai.
- Kya baad ke round ka best score pehle wale se kam ho sakta hai? **Haan.** Pehle sample me round 2 ke 18 ke baad round 3 ka best 7 hai. Yahin missing reset dikhta hai.
- Kya har number kam se kam 1 hai? **Haan.** To har score kam se kam 1 hai, aur `best` ko 0 se shuru karna safe hai.

**Output.** `T` lines; line `i` round `i` ka best score hai.

> **Note:** Digit loop `while (v > 0) { s += v % 10; v /= 10; }` `v` ko khatam kar deta hai: wo 0 par rukta hai. Agar loop ke baad bhi number chahiye (dry run ke liye, ya chhapne ke liye), to pehle uski copy banao aur loop copy par chalao.

## Hal tak pahuncho

Ise andar se bahar ki taraf banao:

1. **Ek card.** `s = 0`; jab tak `v > 0`: `v % 10` ko `s` me jodo, phir `v /= 10`. Ye digits chapter ka digit-sum loop hai.
2. **Ek round.** `best = 0`. `n` cards me se har ek ka `s` nikaalo; agar `s > best`, to `best = s` rakho. Cards ke baad `best` chhapo.
3. **Saare rounds.** `T` padho aur step 2 ko `T` baar dohraao. `best` ko is loop ke andar declare karo, taaki har round ki shuruaat me wo 0 ho.

**Udaharan 1:** `19 505 1000` → `10`

Kyun ye example? Ye pehle sample ka round 1 hai. Scores hain 1 + 9 = 10, 5 + 0 + 5 = 10, aur 1 + 0 + 0 + 0 = 1. 2 cards 10 par barabar hain, aur jawab score hai, card nahi, isliye tie se kuch nahi badalta. Sabse bade number, 1000, ka score sabse chhota hai.

**Udaharan 2:** `99 18`, phir `7 30` → `18`, phir `7`

Kyun ye example? Ye pehle sample ke round 2 aur 3 hain. Round 2 ka best 18 hai. Round 3 ka best sirf 7 hai. Agar `best` reset nahi hota, to round 3 `18` chhaapta hai. Aur jo code sirf aakhri card ka score rakhta hai wo `9` aur `3` chhaapta hai.

**Udaharan 3:** `999999999999999999 1000000000000000000`, phir `123456789012345678` → `162`, phir `81`

Kyun ye example? Ye doosra sample hai. 18 nines sabse bada mumkin score dete hain, 162. 10^18 sabse bada card hai, score 1 ke saath. In numbers ko 64 bits chahiye: `int` ke saath read hi fail ho jaata hai.

| Round | Cards | Scores | Best | Reset nahi | Sirf aakhri card |
|---|---|---|---|---|---|
| 1 | 19 505 1000 | 10 10 1 | 10 | 10 | 1 |
| 2 | 99 18 | 18 9 | 18 | 18 | 9 |
| 3 | 7 30 | 7 3 | 7 | 18 | 3 |

**Observations.**

- Bada number matlab bada score nahi: 1000 ka score 1 hai, par 99 ka 18.
- `s` har card ke liye reset hona chahiye, aur `best` har round ke liye. Ye "phir se shuru" ke 2 alag levels hain.
- Har card digit loop ke zyada se zyada 19 rounds leta hai, to kaam lagbhag 19 × (`n` ka sum) hai.

### Brute force

Har round ko text ki line ki tarah padho. Har word ke digit characters jodo. Round ke saare scores ek list me rakho, aur `max` se sabse bada chhapo.

```text
READ T
REPEAT T TIMES:
    READ the line with n
    READ the next line and split it into words
    sums ← empty list
    FOR each word w:
        total ← 0
        FOR each character ch of w: total ← total + the digit ch
        add total to sums
    PRINT the largest value in sums
```

Ise kabhi 64-bit numbers nahi chahiye, kyunki ye text par kaam karta hai. Par ye poore round ke scores ek list me rakhta hai.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n
    best ← 0                     (fresh for this round)
    REPEAT n TIMES:
        READ x                   (64-bit)
        s ← 0                    (fresh for this card)
        v ← x
        WHILE v > 0:
            s ← s + v % 10
            v ← v / 10
        IF s > best THEN best ← s
    PRINT best
```

**Ek galat mod: `while (t--)` loop ke upar `int best = 0;`.** Pehle sample ke round 1 aur 2 sahi hain, kyunki unke best scores badhte hain. Round 3 `7` ki jagah `18` chhaapta hai, purana best.

**Ek aur galat mod: `best` hi nahi.** Kuch code har card ke liye `s` reset karta hai par round ke baad `s` chhaapta hai. Ye sirf aakhri card ka score hai: pehle sample ke liye `1 9 3`.

> **Note:** Har variable ke liye uska level batao. `t`: poora program. `n`, `best`: ek round. `x`, `s`, `v`: ek card. Har ek ko uske level ki shuruaat me, sahi loop ke andar, declare karo.

## Code likho

Submit karne se pehle ye check karo:

- Kya `best` round loop ke andar `= 0` ke saath declare hai?
- Kya har card ke liye, card loop ke andar, `s` 0 hota hai?
- Kya card number 64-bit hai (`long long`, `long`)? C me, kya aap use `%lld` se padhte ho?
- JavaScript me, kya aap digits text se jodte ho, ya `BigInt` use karte ho? `Number` 2^53 ke baad digits kho deta hai.
- Kya aap card loop ke baad, har round me ek baar, `best` chhaapte ho?
- Kya samples `10 18 7` aur `162 81` chhaapte hain, har line me ek?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:best-score-dry-run]]

| tc | Card x | s | Baad me best |
|---|---|---|---|
| 1 | 19 | 10 | 10 |
| 1 | 505 | 10 | 10 |
| 1 | 1000 | 1 | 10 |
| 2 | 99 | 18 | 18 |
| 2 | 18 | 9 | 18 |
| 3 | 7 | 7 | 7 |
| 3 | 30 | 3 | 7 |

Round 3 ke pehle card par `best` phir 0 hai, isliye 7 naya best ban jaata hai.

**Time complexity (samay) kya hai?** O(T + 19 × sum of n): har card digit loop ke zyada se zyada 19 rounds leta hai. Bounds ke saath ye 2 × 10^6 steps se kam hai. Brute force ka time wahi hai par wo scores ki list rakhta hai.

**Space complexity kya hai?** O(1): current round aur card ke liye kuch numbers.

**Interesting observations.**

- Kyunki har number kam se kam 1 hai, `best = 0` safe shuruaat hai. Agar 0 card ho sakta, to uska score 0 hota, aur `best = 0` phir bhi sahi rehta.
- Kisi number ka digit sum aur number khud 9 se divide karne par same remainder chhodte hain. Ye achha check hai: 505 → 10, aur dono 1 chhodte hain.

**Common mistakes.**

- `best` ko round loop ke upar declare karna.
- Har card ke liye `s` reset na karna, jisse round ke andar scores jama hote jaate hain.
- 10^18 tak ke number ke liye `int x`.
- Best ki jagah aakhri card ka score chhaapna.

> **Note:** "Har case ka best" ke achhe hand test me baad ka ek case ho jiska best pehle wale case ke best se **chhota** ho. Agar best sirf badhta hai, to missing reset chhupa rehta hai.

**Related problems.** `sum-of-digits-big` ek 64-bit number ka digit-sum loop hai. `t-cases-first-bad-reading` bhi har case me list padhti hai aur har case ka ek jawab rakhti hai. `t-cases-sum-of-list` isi tarah har case ka total reset karti hai.

**Interview follow-up.** Agar statement best score wala card maange, aur tie par sabse chhota aisa card, to? Har round ke 2 variables rakho, `best` aur `bestCard`. Dono ko tab update karo jab `s > best`, ya jab `s == best` aur `x < bestCard`. Tie rule ek aur condition hai; loops waise hi rehte hain.

**Har round ke liye `best` aur har card ke liye `s` reset karo, numbers 64 bits me padho, aur sabse bada digit sum rakho.**
