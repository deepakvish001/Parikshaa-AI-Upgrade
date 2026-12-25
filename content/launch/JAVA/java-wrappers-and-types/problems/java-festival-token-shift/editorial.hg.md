## Samasya

**Letters aur digits ko unke apne gole mein kaise ghumayein?**

```text
Input   Output
2       Cd1-b
Ab9-z
```

`k = 2` ke saath `A` se `C` aur `b` se `d` banta hai. Digit `9` apne gole ke ant se aage jaakar `1` par aata hai, `z` se `b` banta hai, aur `-` ko kuch nahi hota.

## Samasya samjho

- Teen gole hain: chhote letters, bade letters aur digits.
- `k` negative aur bahut bada ho sakta hai.
- Symbols waise hi rehte hain.

> **Note:** char ke saath jod ka result int hota hai, isliye wapas `char` mein cast chahiye.

## Hal tak pahuncho

### Example 1: peeche chalna

`k = -3` aur code `b4` lo. `b` ki jagah 1 hai. -3 jodne par -2 aata hai, aur 26 se floorMod 24 deta hai, yaani `y`. `4` ki jagah 4 hai. -3 jodne par 1 aata hai, yaani `1`. Naya code `y1` hai.

**Kyun ye example?** isme negative value dikhti hai jise gole mein wapas laana padta hai.

### Brute force

Ek ek step chalo aur ant ke baad shuru par kood jao. Bade `k` ko pehle chhota karna padta hai, aur direction ka dhyan rakhna padta hai.

### Optimal

`char` number ki tarah chalta hai, isliye `c - 'a'` alphabet mein uski jagah hai. `k` jodo, gole ki size se `Math.floorMod` lo taaki result kabhi negative na ho, pehla character phir jodo aur `char` mein cast karo.

## Code likho

Input padho, `turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(length) hai.

Aam galti: `%` use karna. Java mein `-2 % 26` ka result `-2` hai, to `a` se pehle wala character ban jaata hai.

**Jagah nikalo, jodo, floorMod lo, shuruaat jodo, cast karo.**
