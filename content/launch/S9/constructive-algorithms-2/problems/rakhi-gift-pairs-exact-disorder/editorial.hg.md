## Samasya

**n ki line par theek m alag swaps aise karo ki galat kram wale jode theek k hon.**

```text
Input   Output
1       5 3 2 4 1
5 2 8
```

`5 3 2 4 1` me box 5 chaar chhote boxes se aage hai, box 3 do se, box 2 ek se aur box 4 ek se. Total 8 jode.

## Samasya samjho

- Jawab ek aisi permutation hai jo apni hi inverse hai, `n - 2m` fixed places ke saath.
- Input me `k` 10 billion tak ho sakta hai, to 64-bit numbers lo.
- Sahi lines kai ho sakti hain; koi bhi ek print karo.

> **Note:** `L` doori wali places ka ek swap theek `2L - 1` jode galat kram me daalta hai.

## Hal tak pahuncho

### Example 1: chaar places par do swaps

Swaps (1,2) aur (3,4) se gadbad 2. Swaps (1,4) aur (2,3) se 6. 4 ke liye dono arcs ko cross karna padega: (1,3) aur (2,4), yani line `3 4 1 2`.

**Kyun ye example?** Spare place na ho to bina crossing wale arcs 4 nahi bana sakte.

### Brute force

Boxes ki har arrangement try karke gino. 15 dost bhi bahut zyada hain.

### Optimal

Swaps ko arcs maano. Arcs cross na karein to gadbad `2L - 1` ka jod hai, to total lambai `S = (k + m) / 2` chahiye. Line ko brackets ki tarah padho. Padosi jodiyan `()()` se `S = m` milta hai, aur ek bracket ek place khiskane se `S` 1 badalta hai, `m(n - m)` tak. To `k` ki parity `m` jaisi aur `k` `m` se `m(2n - 2m - 1)` tak hona chahiye. Jab brackets poori line bhar dein to `S` ki parity `m` jaisi hi hoti hai. Tab `S + 1` banao aur ek nested jode `((` ko cross karo, jo 2 ghata deta hai.

## Code likho

Input padho, `swapGifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rakhi-gift-pairs-exact-disorde-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye sochna ki bina crossing wale arcs kaafi hain. Jab koi apna box nahi rakhta to aadhi values chhoot jaati hain.

**Pehle simple family se banao, phir ek chhota local move rakho jo bachi hui class theek kare.**
