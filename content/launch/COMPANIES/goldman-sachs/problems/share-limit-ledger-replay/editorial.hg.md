## Samasya

**Holding limits ke saath orders ki range ke replay ka jawab do, beech me corrections bhi aate hain.**

```text
Input         Output
5 4 10        8
6 -9 7 8 -2   7
2 1 5 0       10
2 2 3 4
1 2 -1
2 1 3 0
```

0 se shuru karke orders 6, -9, 7, 8, -2 se 6, 0, 7, 10, 8 milta hai. 9 ki sale 0 par aur 8 ka buy 10 par kat jata hai.

## Samasya samjho

- Type 2 request `x` shares se shuru karti hai aur sirf `l` se `r` tak ke orders chalati hai.
- Har order alag se katta hai, isliye orders ka sum kaafi nahi.
- Correction aage ki sab requests ke liye rehta hai.

> **Note:** Range ko order by order chalana sahi hai par bahut slow.

## Hal tak pahuncho

### Example 1: lagataar do cuts

L = 5 aur orders 4, 4, -3 lo. 0 se holding 4, phir 5 (cut), phir 2. 5 se 5, 5, 2. To dono start 2 par khatam hote hain, jabki orders ka sum 5 hai.

**Kyun ye example?** Kate hue orders start ka asar kam kar dete hain, jo simple sum nahi dikha sakta.

### Brute force

Har replay me `l` se `r` tak chalo. 20000 requests me har ek 100000 steps tak, yaani lagbhag 2 billion. Har step ko pichhle step ka result chahiye, isliye compiled code bhi bahut slow hai.

### Optimal

Ek order `h` ko `min(L, max(0, h + v))` banata hai. Aise do steps milkar phir `min(high, max(low, h + add))` jaise hote hain: adds jud jate hain, aur naye `low` aur `high` left block ke `low` aur `high` ko right block se chala kar milte hain. To segment tree har block ke ye teen numbers rakhta hai. Correction ek leaf ke upar ke blocks dobara banata hai. Replay `x` ko O(log n) blocks se left to right chalata hai. Block sums ko 64 bits chahiye.

## Code likho

Input padho, `replayLedger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:share-limit-ledger-replay-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: right side ke blocks ko milne ke order me lagana. Unhe left se right chalna chahiye.

**Agar har step ek function hai aur functions jud kar same shape bante hain, to segment tree unhe rakh sakta hai.**
