## Samasya

**Loads badalte rehne par, feeders ki range me theek k feeders band karke, koi do padosi nahi, sabse zyada load bachao.**

```text
Input       Output
5 5         12
5 1 4 2 7   16
2 1 5 2     -1
2 1 5 3     9
2 2 3 2
1 5 1 0
2 1 5 2
```

Feeders 1 se 5 aur k = 2 ke liye best pair 5 aur 7 hai, total 12. k = 3 ke liye sirf places 1, 3 aur 5 chalti hain: 5 + 4 + 7 = 16.

## Samasya samjho

- Theek `k` feeders, `k` tak nahi.
- `l` se `r` ke bahar ke feeders bilkul nahi gine jaate.
- Impossible case me `-1`, aur saare loads positive hain, to koi asli jawab aisa nahi dikhta.

> **Note:** Sabse bade load ko greedy se lena galat ho sakta hai: 9, 10, 9 me bahar ke do feeders 18 dete hain.

## Hal tak pahuncho

### Example 1: do halves jodna

Left loads 3, 8 aur right loads 6, 2 lo, k = 2. Left half akela ek hi le sakta hai. Best single picks 8 aur 6 hain, par wo joint par chhoote hain. To 8 + 2 = 10 aur 3 + 6 = 9 dekho. Jawab 10 hai.

**Kyun ye example?** Har half ko batana padta hai ki uska end feeder use ho to kya ho sakta hai, aur na ho to kya.

### Brute force

Har sawaal ke liye range par DP chalao. 30000 sawaalon me 30000 steps, yaani lagbhag 900 million.

### Optimal

Node me `best[first][last][count]` rakho: first aur last batate hain ki end feeders band hain ya nahi, count 0 se 3 tak. Leaf me ya to count 0 aur kuch band nahi, ya count 1 aur dono flags on. Jodne ke liye left ki har state ko right ki har state se milao aur jahan left ka last aur right ka first dono band hon use chhodo. Result ka first flag left se aur last right se aata hai. Query apne blocks left se right jodti hai.

## Code likho

Input padho, `bestRelief` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:switch-off-k-feeders-apart-run]]

Time complexity O(16 · (n + q · log n)) hai aur extra space O(16 n) hai.

Aam galti: end flags ke bina har count ki sirf best value rakhna. Tab joint check hi nahi ho sakta.

**Jab rule padosiyon ko jodta ho, to node me dono ends ki choice rakho.**
