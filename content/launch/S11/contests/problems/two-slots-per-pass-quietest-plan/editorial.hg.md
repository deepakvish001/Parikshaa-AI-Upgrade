## Samasya

**Har pass ki ek window chuno bina common minute ke, aur sabse bada noise chhota se chhota rakho.**

```text
Input         Output
4             7
2 1 5 10 1
2 10 2 2 6
2 20 3 30 4
2 30 7 20 8
```

Sample 1 me pass 3 aur 4 ko time 20 aur 30 baantne hain. Ek batware me noise 3 aur 7, doosre me 4 aur 8. To jawab 7 hai.

## Samasya samjho

- Window `x` se `x+d-1` tak hai; sirf chhoone wali windows theek hain.
- Sirf sabse bada chuna hua noise matter karta hai.
- `-1` matlab saari windows ke saath bhi koi choice nahi.

> **Note:** Choices 2^n hain, to clashes ko forced moves me badalna padta hai.

## Hal tak pahuncho

### Example 1: ek chhoti chain

Do passes, dono `d = 4`. Pass 1 start 1 (noise 1) ya 10 (noise 9). Pass 2 start 2 ya 3 (noise 2). Pass 2 ke dono start minute 1 se 4 se takraate hain, to pass 1 ko 10 par jaana padta hai aur jawab 9 hai.

**Kyun ye example?** Shaant window kahin aur buri choice majboor kar sakti hai.

### Brute force

Saari `2^n` choices try karo. 20 passes ke aage ye mumkin nahi.

### Optimal

Agar limit `T` chalti hai to badi limit bhi chalegi, to noise values par binary search. Fixed `T` par window on matlab pass use chunta hai, off matlab doosri. `T` se zyada noisy window off majboor hai. Do overlapping windows dono on nahi. Start se sort karo: kisi window ko overlap karne wali baad ki windows ek range hain, to us se segment tree node tak edge do jiska matlab hai neeche ki saari windows off. Ulti edges doosre tree se do, jiska matlab hai neeche koi window on hai. Phir strongly connected components limit ka faisla karte hain.

## Code likho

Input padho, `minNoise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-slots-per-pass-quietest-pl-run]]

Time complexity O(n log^2 n) hai aur extra space O(n log n) hai.

Aam galti: sirf aage wali edges banana. 2-SAT me har implication ki ulti bhi chahiye.

**2-SAT me clauses bahut ho to extra nodes se share karo.**
