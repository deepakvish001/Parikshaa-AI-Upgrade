## Samasya

**n numbered beads ko rangeen strands aur even length ki rangeen rings me pirone ke tareeke gino.**

```text
Input   Output
4 2 2   154
```

Ek hi ring mumkin hai, sabhi 4 beads wali: 3 gole, 2 rang. Sirf strands se 148 displays bante hain, aur 148 + 6 = 154.

## Samasya samjho

- Har bead theek ek piece me hai; akela bead bhi strand hai.
- 2 ya zyada beads ke strand ke k!/2 roop hain, ring ke (k-1)!/2.
- `s` aur `r` rangon ki ginti hain.

> **Note:** Beads par number hain, isliye `x^k / k!` wali series sahi baithti hai.

## Hal tak pahuncho

### Example 1: 5 beads, dono tarah ke liye ek ek rang

Sirf strands se 5 beads ke 206 displays bante hain. 4 beads ki ring ho to bacha hua bead 5 tareeke se aur gola 3 tareeke se chuna jaata hai, yaani 15 aur. Kul 221.

**Kyun ye example?** Isse dikhta hai ki 5 beads ki ring nahi ginni hai.

### Brute force

Bead 1 wala piece chuno aur baaki ko phir se gino. Ye n² / 2 steps hain, 10^6 beads ke liye bahut slow.

### Optimal

Strands se S = s(x + x²/(2(1 - x))) milta hai, rings se R jiska R' = r x³ / (2(1 - x²)) hai. Saare displays ki series G = exp(S + R) hai. To G' = G (S + R)'. (1 - x)²(1 + x) se guna karo: ab dono taraf G aur G' chhote polynomials se guna hain. x^m ka coefficient m + 1 beads ka jawab pehle ke paanch jawabon se deta hai. Factorials andar le lo to sirf s/2 aur r/2 ke liye inverse chahiye.

## Code likho

Input padho, `countDisplays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:strands-and-even-rings-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: s/2 ko integer division se nikaalna. Prime ke modulo me 2 ka inverse lo.

**Jab logarithm ka derivative simple ho, to exponential kabhi mat nikaalo.**
