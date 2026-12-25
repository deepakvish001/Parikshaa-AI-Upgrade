## Samasya

**Wo beats gino jinme pehle pointer ka mark doosre se chhota hai.**

```text
Input     Output
4         2
5 5 1 2   2
5 5 2 1   4
6 4 2 3   0
4 7 3 3
```

Pehle dial par marks ke pairs (1,2), (2,4), (3,1), (4,3), (0,0) hain. Do me pehla chhota hai. Baaki dials bhi aise hi gine jaate hain, jawab 2, 4 aur 0.

## Samasya samjho

- `i` beats ke baad marks `a·i mod m` aur `b·i mod m` hain.
- Barabar marks nahi ginte.
- 10000 dials me se har ek par `n` 10^9 ho sakta hai, to beats par loop nahi chalega.

> **Note:** `c = (a - b) mod m` rakho. `c·i` ka remainder dono marks ka difference hai, range 0 se m - 1 me laaya hua.

## Hal tak pahuncho

### Example 1: pehla pointer dheema hai

`m = 10`, `a = 3`, `b = 7` aur beat 2 lo. Marks 6 aur 4 hain, to wo peeche nahi. Yahan `c = 6` aur `c·2 mod 10 = 2`, jo 6 - 4 hi hai, kuch juda nahi. Beat 1 par marks 3 aur 7 hain, aur `c mod 10 = 6`, 3 - 7 + 10 ke barabar hai, to wo peeche hai.

**Kyun ye example?** Wahi teen numbers dono cases dikhate hain: extra 10 ke bina aur uske saath.

### Brute force

Har beat par dono pointers chalao aur compare karo. Total 10^13 tak moves ban jaate hain.

### Optimal

Maano `x` aur `y` dono marks hain. `c·i mod m`, `x ≥ y` par `x - y` hai, aur `x < y` par `x - y + m`. To "peeche" ka indicator wahi extra `m` hai, `m` se divide kiya hua. Har remainder ko `v - m·floor(v / m)` likho. Indicator `floor(a·i/m) - floor(b·i/m) - floor(c·i/m) + (c - a + b)·i/m` ban jaata hai. Aakhri hissa `a ≥ b` par 0 aur `a < b` par `i` hai. `i` par jodne ke liye teen floor sums chahiye, har ek Euclid ke algorithm jaisa.

## Code likho

Input padho, `countBehind` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-drummers-on-round-dial-run]]

Time complexity O(t · log m) hai aur extra space O(1) hai.

Aam galti: aakhri hissa bhool jana. Tab `a < b` wale har dial ka jawab galat, yahan tak ki negative aata hai.

**Do remainders ka comparison bas kuch floors hai, aur floors tez jod sakte hain.**
