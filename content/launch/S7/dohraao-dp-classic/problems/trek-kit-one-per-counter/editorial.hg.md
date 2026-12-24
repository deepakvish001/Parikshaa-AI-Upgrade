## Samasya

**Har counter se ek item kiraaye par lo, budget ke andar, sabse zyada comfort ke saath.**

```text
Input       Output
4 9         23
2 2 6 4 9
2 1 4 3 7
2 2 3 3 8
2 1 2 2 5
```

Har counter se ek item aata hai, kiraya 9 ke andar rehta hai, aur fit hone wala best comfort 23 hai.

## Samasya samjho

- Har counter se theek ek item lena hi hai.
- Sirf total kiraye par limit hai.
- `-1` matlab koi poora chunaav fit nahi.

> **Note:** Counter chhod nahi sakte, isliye namumkin amounts mark rehne chahiye.

## Hal tak pahuncho

### Example 1: mehnga pehla chunaav

Budget 6 aur do counters lo: jacket (5 rupaye, 9) ya (2, 4), aur jute (5, 8) ya (4, 7). Achhi jacket ke baad sirf 1 rupaya bachta hai, jo kam hain. Sasti jacket aur doosre jute 6 rupaye me 11 dete hain.

**Kyun ye example?** Sabse aaraamdayak pehla item baaki sab bigaad sakta hai.

### Brute force

Har combination try karo. 50 counters aur 10 items par ye 10^50 hain.

### Optimal

`best[s]` maano ab tak ke counters ke baad theek s kiraye ka sabse zyada comfort. Shuru me sirf s = 0 possible hai. Agle counter ke liye nayi table banao jo namumkin se shuru hoti hai. Har item (kiraya p, comfort h) ke liye jahan `best[s - p]` possible hai wahan `best[s - p] + h` try karo. Table badal do. Jawab uski sabse badi value hai. Kharcha budget guna items ki ginti hai.

## Code likho

Input padho, `chooseKit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-kit-one-per-counter-run]]

Time complexity O(B · K), K is the total number of items hai aur extra space O(B) hai.

Aam galti: nayi table ko purani ki copy se shuru karna, jisse counter skip ho jaata hai.

**Jab chunna zaroori ho, to nayi table sirf purani se banao.**
