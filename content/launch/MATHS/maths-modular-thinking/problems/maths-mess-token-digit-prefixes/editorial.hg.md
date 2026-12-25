## Samasya

**Token ke wo prefixes gino jo k se divisible hain, aur poore token ka remainder print karo.**

```text
Input   Output
7       2 3
14353
```

k = 7 ke saath har digit ke baad remainders 1, 0, 3, 0 aur 3 hain. Unme do 0 hain, aur aakhri wala counter hai.

## Samasya samjho

- Prefix matlab token ki pehli kuch digits, ek number ki tarah padhi hui.
- Token me `10^5` digits ho sakti hain, to wo kisi integer type me nahi aata.
- Lucky pal matlab remainder `0`.

> **Note:** Kisi number ka mod `k` remainder wo hai jo `k` ke saare multiples nikaalne ke baad bachta hai. `k` ka multiple jodne ya ghatane se wo nahi badalta.

## Hal tak pahuncho

### Example 1: beech me zero wala token

`k = 6` aur token `204` lo. 2 ke baad remainder 2 hai. 0 ke baad `20 % 6 = 2`. 4 ke baad `24 % 6 = 0`. To ek lucky pal aur counter 0.

**Kyun ye example?** Zero digit bhi 10 se guna karwati hai, to aage le jaane wali value badal sakti hai.

### Brute force

Har prefix ko bada number banakar divide karo. Saare prefixes me kul karib `10^10` digits hain, jo bahut zyada kaam hai.

### Optimal

Maan lo prefix `x = qk + r` hai. Digit `d` ke baad number `10x + d = 10qk + 10r + d` hai. `10qk` hissa `k` ka multiple hai, to uska farak nahi padta. Isliye naya remainder `(10r + d) % k` hai. `r = 0` se shuru karo, har digit par ek baar lagao aur zeros gino. `10r + d` karib `10^10` tak ja sakta hai, to 64 bit type lo.

## Code likho

Input padho, `tokenCounter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-token-digit-prefixe-run]]

Time complexity O(L) hai aur extra space O(1) hai.

Aam galti: remainder ko 32 bit integer me rakhna, ya 3 aur 9 ke alawa kisi `k` par digit sum ka niyam lagana.

**Lamba number mod k padhna ho to sirf remainder aage le jao.**
