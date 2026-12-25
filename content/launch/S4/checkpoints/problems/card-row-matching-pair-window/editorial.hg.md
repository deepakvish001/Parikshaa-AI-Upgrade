## Samasya

**Wo blocks gino jinme same number ke pairs `lo` se `hi` tak hon.**

```text
Input     Output
4 1 2     3
1 2 1 1
```

1, 2, 1, 1 me teen blocks me 1 ya 2 pairs hain. Poori row me 3 pairs hain.

## Samasya samjho

- Pair do alag positions hain jin par same number ho.
- Limits `5 · 10^9` tak ja sakti hain, to 64-bit lo.
- `lo` = 0 ho to bina pair wale blocks bhi gine jaate hain.

> **Note:** Block bada hone par uska score sirf badhta hai.

## Hal tak pahuncho

### Example 1: neeche ki limit zero

`lo` = 0, `hi` = 0 aur cards 5, 6, 5 lo. Bina pair wale blocks teen akele cards, (5, 6) aur (6, 5) hain. Teeno wale block me ek pair hai. Jawab 5 hai.

**Kyun ye example?** `lo` = 0 par ghatane ko kuch nahi, jiska code me alag dhyan chahiye.

### Brute force

Har card se shuru karo, block badhao aur counts update karo. Karib `5 · 10^9` steps.

### Optimal

Score zyada se zyada `x` wale blocks ek pass me gino. Right sira badhao aur score me andar pehle se maujood same cards ki ginti jodo. Jab tak score `x` se upar hai, left card hatao: pehle uska count ghatao, phir naya count score se ghatao. `left` se `right` tak har shuruaat chalti hai, to `right - left + 1` jodo. Jawab `atMost(hi) - atMost(lo - 1)` hai, aur `atMost(-1)` 0 hai.

## Code likho

Input padho, `countBalancedBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:card-row-matching-pair-window-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `atMost(lo)` ghatana, jisse theek `lo` score wale blocks chale jaate hain.

**Badhti hui quantity ki range do "zyada se zyada" ginti ka fark hai.**
