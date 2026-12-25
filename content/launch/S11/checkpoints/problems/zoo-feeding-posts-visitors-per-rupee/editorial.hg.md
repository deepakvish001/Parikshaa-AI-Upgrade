## Samasya

**Posts aise chuno ki `w` ka koi hissa khaali na ho, aur total visitors divided by total kharch sabse bada ho.**

```text
Input   Output
3 2     9 5
6 1 3
2 5 3
```

1 aur 3 ki posts `w = 2` ka niyam maanti hain aur 9/5 deti hain. Enclosure 2 jodne par 10/10 hota hai, jo kharab hai.

## Samasya samjho

- Plan posts ka ek set hai.
- Do posts ke beech zyada se zyada `w - 1` khaali enclosures, dono siron par bhi.
- Jawab exact reduced fraction hai.

> **Note:** Kharab apne ratio wali post bhi zaroori ho sakti hai, aur achhi post total ko badha ya ghata sakti hai.

## Hal tak pahuncho

### Example 1: teen enclosures

w = 2, visitors 4, 2, 4 aur kharch 2, 4, 2 lo. Akela enclosure 2 niyam maanta hai aur 2/4 deta hai. Posts 1 aur 3 se 8/4 = 2 milta hai. Teeno se 10/8. Jawab 2 1 hai.

**Kyun ye example?** Yahan ek akeli post valid hai par best se bahut door.

### Brute force

Posts ke saare sets try karo, niyam check karo aur exact fractions compare karo. Sets 2^n hain, to lagbhag 20 enclosures hi limit hai.

### Optimal

Plan x se behtar tabhi hai jab uski posts par `s - x·c` ka sum 0 se upar ho. `x = p/q` ke liye `s·q - p·c` lo, sab integers. Sabse bada sum ek DP hai: post `i` ki value uska score plus pichhli `w` jagahon ki best value, jagah 0 shuruaat hai. Deque wo maximum average O(1) me deta hai. x = 0 se shuru karo. Jab tak best plan 0 se upar score kare, uska ratio naya x banao. Har step x badhata hai aur kuch hi rounds lagte hain. Best score 0 ho to x hi jawab hai.

## Code likho

Input padho, `bestRatio` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-feeding-posts-visitors-per-run]]

Time complexity O(n · k), k is the number of rounds, about 10 hai aur extra space O(n) hai.

Aam galti: Posts ko unke apne ratio se greedy chunna. Niyam choices ko jodta hai, isliye ye fail hota hai.

**Ratio maximum karna ho to value fix karo, use sum banao, aur sum 0 hone tak value sudhaaro.**
