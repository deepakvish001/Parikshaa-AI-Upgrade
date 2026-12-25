## Samasya

**Paas-paas ki un entries ki jodiyan gino jo ek padosi letters ke swap se alag hain.**

```text
Input   Output
4 2     3
abc
bac
abc
acb
```

`abc` aur `bac` me pehle do letters ka swap hai. `bac` aur agle `abc` me bhi wahi. Aakhri jodi `abc`, `acb` me aakhri do letters ka swap hai. Do same codes nahi ginte.

## Samasya samjho

- Limit `k` register ki positions par hai, letters par nahi.
- Do same letters swap karne se kuch nahi badalta, to use chhod do.
- Positions ki har jodi ginti hai, codes repeat hon tab bhi.

> **Note:** Code me zyada se zyada 10 letters hain, to partner zyada se zyada 9 hi ho sakte hain. Yahi poori trick hai: register me dhoondhne ke bajaye partner khud banao.

## Hal tak pahuncho

### Example 1: ek chhota register

Codes `xy`, `yx`, `yx` aur `k = 2` lo. Doosra code aata hai to map me `xy` ek baar hai, total 1. Teesra code `yx` phir `xy` ek baar paata hai, total 2. Do same `yx` entries ki jodi nahi ginti.

**Kyun ye example?** Isme ek code repeat hai, to dikhta hai ki positions gini jaati hain aur same codes partner nahi hote.

### Brute force

Har entry ko pichhli k entries se milao. 50000 entries aur k lagbhag 25000 par ye ek billion se zyada comparisons hain, bahut slow.

### Optimal

Ek map rakho: code se uski ginti, sirf pichhli k entries me. Naye code ke har do alag padosiyon ko swap karo, result map me dekho aur ginti jodo. Alag jagah ke swap alag strings dete hain, to kuch do baar nahi ginta. Phir naya code jodo aur window se bahar hua code hatao.

## Code likho

Input padho, `countSlips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:payment-reference-neighbour-sl-run]]

Time complexity O(n · L^2) hai aur extra space O(n · L) hai.

Aam galti: Same padosiyon ko skip karna bhool jaana. Tab code apni saari copies ko slip pair gin leta hai.

**Jab kisi string ke padosi kam hon, to jodiyan milane ke bajaye unhe banao aur map me dekho.**
