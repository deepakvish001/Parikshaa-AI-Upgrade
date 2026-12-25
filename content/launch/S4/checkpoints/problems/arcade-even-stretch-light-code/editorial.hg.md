## Samasya

**Even lambai wale blocks gino jinka XOR `k` ho.**

```text
Input     Output
4 3       3
1 2 1 2
```

Numbers 1, 2, 1, 2 aur `k` = 3 par teeno padosi jode 3 dete hain. Lambai 4 ka koi block nahi.

## Samasya samjho

- Block lagataar rounds ki line hai.
- Dono shartein sach honi chahiye: XOR aur even lambai.
- Jawab `2.5 · 10^9` ke paas ja sakta hai.

> **Note:** XOR khud hi apna undo hai, to block ka XOR do prefix values ka XOR hai.

## Hal tak pahuncho

### Example 1: dono tarah ki lambai wale match

`k` = 0 aur numbers 4, 4, 0 lo. Prefix values 0, 4, 0, 0 hain. Position 2 position 0 se milta hai: even, gino. Position 3 position 0 se milta hai: lambai 3, nahi. Position 3 position 2 se milta hai: lambai 1, nahi. Position 3 aur position 1 nahi milte. Jawab 1 hai.

**Kyun ye example?** Ek hi prefix value teen baar aati hai, par unme sirf ek jodi even doori par hai.

### Brute force

Har shuruaat try karo, block badhao aur XOR rakho. Karib `n^2 / 2` = `5 · 10^9` steps.

### Optimal

`p[i]` pehle `i` numbers ka XOR ho. `l` ke baad se `r` tak ke block ka XOR `p[l] ^ p[r]` hai, to `p[l] = p[r] ^ k` chahiye. Lambai `r - l` even tabhi hai jab `l` aur `r` dono even ya dono odd hon. Isliye do count tables rakho, har parity ki ek. Ek baar chalo: pehle is parity ki table se pichhle matches jodo, phir abhi wala prefix usme daalo. Position 0, value 0, shuru me even table me jaati hai.

## Code likho

Input padho, `countEvenMatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:arcade-even-stretch-light-code-run]]

Time complexity O(n) hai aur extra space O(2^17) hai.

Aam galti: position 0 bhool jaana, jisse round 1 se shuru hone wala har block kho jaata hai.

**Lambai par extra shart table ki extra key ban jaati hai.**
