## Samasya

**Card ki line par commands chalao aur batao har T kya uthata hai.**

```text
Input   Output
7       9
A 4     4
A 9     6
F
T
A 6
T
T
```

Cards 4 aur 9 judte hain, phir line palatti hai, to 9 left me hai. Right me 6 jodne ke baad takes 4 aur 6 dete hain.

## Samasya samjho

- `A` hamesha abhi ke right siray par jodta hai.
- `T` hamesha abhi ke left siray se leta hai.
- `F` badalta hai ki kaunsa asli sira kaunsa hai.

> **Note:** Line palatne se sirf hamara dekhne ka tareeka badalta hai.

## Hal tak pahuncho

### Example 1: do adds ke beech ek turn

A 2, F, A 8, T lo. 2 peeche store hota hai. F flag set karta hai. Card 8 aage store hota hai, to store 8, 2 hai. T peeche se leta hai aur 2 bolta hai.

**Kyun ye example?** Turn ke baad juda card bhi khiladiyon ko right me hi dikhna chahiye.

### Brute force

Har F par asli list ulti karo. 50000 cards aur 50000 turns par 2.5 billion moves.

### Optimal

Ek deque aur flag `turned` rakho. False ho to peeche jodo aur aage se lo. True ho to aage jodo aur peeche se lo.

## Code likho

Input padho, `playRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:card-row-turn-around-game-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: lene wala sira palatna par jodne wala sira palatna bhool jaana.

**Sasta reverse karna ho to data nahi, siron ka matlab ulta karo.**
