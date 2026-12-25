## Samasya

**Left-right bhatakti chitthi ke office l se pehle office r pahunchne ka chance batao, jab chances badalte rehte hain.**

```text
Input         Output
4 3           570425345
50 50 75 50   332748118
2 1 2 4
1 3 50
2 1 2 4
```

Offices 2 aur 3 ke ratios 1 aur 1/3 hain, to upar 1 aur neeche 1 + 1 + 1/3. Chance 3/7 hai. Office 3 ke 50 hone ke baad 1/3.

## Samasya samjho

- Sirf `l` aur `r` ke beech ke offices hi chitthi aage bhejte hain.
- `l` se chance 0 hai aur `r` se 1.
- Jawab fraction hai, jo modulo 998244353 me print hota hai.

> **Note:** Bhejne ki ginti bahut badi ho sakti hai, to unhe simulate mat karo.

## Hal tak pahuncho

### Example 1: beech me teen barabar offices

`l = 1`, `r = 5` aur saare chances 50 lo. Har ratio 1 hai, to saare differences barabar. Office 2 se chance 1/4, office 3 se 2/4.

**Kyun ye example?** Barabar wala case dimaag me check ho jaata hai, aur alag chances bas differences ko khinchte hain.

### Brute force

Range ke har office ko ek unknown me likhkar solve karo. Har sawaal O(n) hai, kul lagbhag 90 crore steps.

### Optimal

`h(i)` office `i` se chance ho to `h(i) = p·h(i+1) + (1−p)·h(i−1)`. To `h(i+1) − h(i)`, `h(i) − h(i−1)` ka `(1−p)/p` guna hai. Saare differences ek unknown gunaa prefix product hain aur unka jod 1 hai. To jawab `(1 + S(l+1..s−1)) / (1 + S(l+1..r−1))` hai, jahan S prefix products ka jod hai. Do blocks ke liye `P = P1·P2` aur `S = S1 + P1·S2`, jise segment tree badlav ke saath rakh sakta hai.

## Code likho

Input padho, `letterChances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lost-letter-reaches-head-offic-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: blocks ko galat kram me jodna. S offices ke kram par depend karta hai.

**Kadam sirf padosi tak jaayein to differences dekho.**
