## Samasya

**Har wheels block ke liye sabse kam ±1 block turns batao jo sabko modulo k me 0 kar dein.**

```text
Input    Output
3 2 10   5
3 5 2    5
1 3
2 2
```

Block 3 5 2 ke differences 3, 2, −3, −2 hain. Sizes ka total 10 hai, aur ek turn 2 units theek karta hai, to 5 turns.

## Samasya samjho

- Turn aage ya peeche ja sakta hai.
- Numbers ghoom kar wapas aate hain, to 0 tak pahunchne ke kai raaste hain.
- Sawaal wheels ko nahi badalte.

> **Note:** Block ke pehle aur baad 0 lagane par m wheels ke m + 1 differences bante hain jinka total 0 hai.

## Hal tak pahuncho

### Example 1: dono siron ke paas do wheels

k = 10 aur wheels 1 9 lo. Differences 1, 8, −9 hain, remainders 1, 8, 1 aur total 10, to t = 1. Sabse bada 8, −2 ban jata hai. Baaki ka sum 2 hai.

**Kyun ye example?** Isse dikhta hai ki total 0 rakhne ke liye ek difference lamba raasta le sakta hai.

### Brute force

Har sawaal me har wheel ke poore rounds chhote DP se try karo. Ye 2.5·10^9 wheel visits hain.

### Optimal

Ek turn ek difference me 1 jodta aur doosre se 1 ghatata hai. To e ≡ difference (mod k) chuno jinka total 0 aur sizes ka sum sabse kam ho, aur aadha lo. Remainders [0, k) se shuru karo, total t·k hai, aur t sabse bade se k ghatao. Jawab baaki ka sum hai. Block ke andar ke differences ek fixed array ki range hain, to values par persistent segment tree c sabse chhote ka sum deta hai. Do end differences 0, 1 ya 2 lekar jodte hain.

## Code likho

Input padho, `fewestTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reset-a-stretch-of-lock-wheels-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: har difference ko akele chhoti taraf le jana, jisse total bigad jata hai.

**Block operation differences par jodi ban jata hai; modulo ek choice deta hai jise total tay karta hai.**
