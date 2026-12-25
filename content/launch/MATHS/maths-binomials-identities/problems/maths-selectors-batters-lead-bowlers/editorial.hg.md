## Samasya

**Batters aur bowlers ke tay fark wale squads gino, aur un sabke batters.**

```text
Input    Output
4        6 6
2 2 0    6 9
3 1 1    10 8
2 3 -1   0 0
1 1 2
```

Pehle sawaal me 0, 1 aur 2 har side wale squads 1, 4 aur 1 hain, to 6 squads aur 6 caps.

## Samasya samjho

- Squad ka size khula hai; sirf fark tay hai.
- Log alag hain, to alag set alag squad hai.
- `a` se bada ya `−b` se chhota gap kuch nahi deta.

> **Note:** Vandermonde identity: `C(a,0)·C(b,m) + C(a,1)·C(b,m−1) + ... = C(a+b, m)`, yaani do groups se m log chunna.

## Hal tak pahuncho

### Example 1: do rows se chunna

2 ladkiyon aur 3 ladkon se 2 log chuno: 0 ladki par 3 tareeke, 1 par 2·3 = 6, 2 par 1. Total 10, jo `C(5, 2)` hai.

**Kyun ye example?** Har jodi teen me se ek hi case me aati hai, to sum bas jodiyon ki ginti hai.

### Brute force

Har sawaal me batters ki ginti par loop. 20000 sawaal guna 200000 = 4 billion.

### Optimal

`x` batters par `x − d` bowlers hain, aur `C(b, x−d) = C(b, b−x+d)`. Dono neeche wale numbers ka jod `b + d` hai, to sum `C(a+b, b+d)` hai. Caps ke liye `x·C(a,x) = a·C(a−1,x−1)`, aur wahi jod `a·C(a+b−1, b+d−1)` deta hai.

## Code likho

Input padho, `squadCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-selectors-batters-lead-b-run]]

Time complexity O(N + q), N is the largest a + b hai aur extra space O(N) hai.

Aam galti: `C(a+b, b−d)` likhna, jo ulta gap ginta hai.

**Choice ki ek side palat do, to do binomial ek ban jaate hain.**
