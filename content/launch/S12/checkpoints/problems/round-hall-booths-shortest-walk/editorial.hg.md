## Samasya

**Har badlav ke baad wo sabse chhoti walk batao jisme sab vote de sakein.**

```text
Input     Output
4 3 2     2
0 0 0 0   2
4 5       -1
1 3
2 4
```

Sample 1 me booth 4 ki 5 wali akeli line ko booth 4, 1 aur 2 chahiye, har ek par 2 jagah.

## Samasya samjho

- Chalna sirf clockwise hai aur `n` se 1 par ja sakta hai.
- Ek line kai booths me baat sakti hai.
- `-1` sirf total par nirbhar hai.

> **Note:** Badlav tikte hain, to har ek usi circle ko update karta hai.

## Hal tak pahuncho

### Example 1: ek bhaari block

`c = 4` aur lines 9, 6, 0, 0, 0 lo. Booth 1 aur 2 par 15 voters hain. d aur booths ke saath unhe 4 · (2 + d) jagah milti hai. 15 ke liye d = 2 chahiye. Akeli 9 wali line ko 4 · (1 + d) ≥ 9, yaani d = 2 bhi.

**Kyun ye example?** Isse dikhta hai ki sirf ek line nahi, pura block walk tay karta hai.

### Brute force

d = 0, 1, 2, ... try karke circle simulate karo. 30000 badlavon ke liye ye bahut slow hai.

### Optimal

Hall ki condition se sirf padosi lines ke blocks check karna kaafi hai: length `L` ka block `L + d` booths tak pahunchta hai. `b_i = a_i - c` lo. Condition ban jaati hai `b` ka block sum ≤ `c · d`. Segment tree sabse bada aur sabse chhota block rakhta hai; circular sabse bada `max(largest, total - smallest)` hai. Jawab us value ko `c` se divide karke upar round karna hai.

## Code likho

Input padho, `shortestWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-hall-booths-shortest-wal-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: booth `n` se booth 1 par jaane wale blocks bhool jaana.

**Matching ki condition ko maximum block sum me badlo.**
