## Samasya

**Kaunsa khula record aur kaunsi band book aisa score rakhte hain jise sirf valid parchi badal sake?**

```text
Input   Output
2 4     1 4 1 4 0
4 0     1 6 1 1 1
1 1     0 6 1 1 1
9 0     1 12 2 6 0
6 0
```

Pehli parchi 4 jodti hai. Wide apna 1 run aur 1 extra jodti hai, ball nahi. 9 wali parchi refuse hoti hai. Chhakka doosri legal ball poori karta hai.

## Samasya samjho

- `Ball` saada data hai jise program khul kar badalta hai.
- `ScoreBook` apni values rakhti hai, isliye baad ka scribble us tak nahi pahunchta.

> **Note:** `limit` legal balls aa jaane par wide bhi refuse hoti hai.

## Hal tak pahuncho

### Example 1: beech mein refuse hui parchi

Limit 3 wali book `2 0` leti hai: runs 2, balls 1. Phir `0 1`: runs 3, balls 1 hi. Phir `-4 0`: refuse, to runs 3, balls 1 aur `last()` abhi bhi `0 1`.

**Kyun ye example?** dikhta hai ki refusal teeno values ko waisa hi chhodta hai.

### Brute force

Har accept hui parchi vector mein rakho aur har ek ke baad totals dobara gino. 1000 parchiyon par lagbhag paanch lakh steps: chalta hai par bekaar mehnat hai.

### Optimal

`struct Ball` mein sirf do members rakho, taaki braces se bhar sake. `class ScoreBook` mein limit, totals aur `last_` private rakho. `record` kuch bhi badalne se pehle saari conditions check karta hai, aur `last_ = b` se values copy karta hai. `last()` value se return karta hai, to caller ko copy milti hai.

## Code likho

Ek `ScoreBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: check karne se pehle hi parchi ko aakhri maan kar save kar lena.

**Saade data ke liye khula struct, rules wale data ke liye class.**
