## Samasya

**Stretches ke wo pairs gino jinse chaal wala weaver jeet pakki kar sakta hai.**

```text
Input   Output
aab     8
ab
```

Pehli strip se `a` ki value 2, `aa` ki 1 aur `b`, `ab`, `aab` ki 0 hai. Doosri se `a` ki 1 aur `b`, `ab` ki 0. 15 me se 7 pairs barabar hain.

## Samasya samjho

- `a` aur `b` sirf right end par badhte hain.
- Word ek hi baar gina jaata hai, chahe kitni baar aaye.
- Jawab `10^18` se bada ho sakta hai.

> **Note:** Ye do alag khelon ka jod hai, isliye har word ke liye sirf jeet ya haar ka flag kaafi nahi.

## Hal tak pahuncho

### Example 1: chhota sa automaton

Strip `ba` me word `b` badh kar `ba` ban sakta hai, jo aage nahi badhta. To `ba` aur `a` ki value 0 hai, aur `b` ki 1. Isi strip ke saath pair `b`, `b` haarta hai: ek jo kare, doosra wahi copy karta hai.

**Kyun ye example?** Isse dikhta hai ki do jeetne wale words ka pair haar sakta hai.

### Brute force

Saare alag stretches likho aur unke pairs banao. Ek strip me hi ek billion se zyada ho sakte hain, to ye namumkin hai.

### Optimal

Suffix automaton ke ek state ke saare words ek hi jagahon par khatam hote hain, to unki chaalein aur Grundy value ek hai: agli states ki values ka mex. Values lambi states se chhoti ki taraf bharo. State me `len - len(link)` words hain; unhe uski value ke count me jodo. Sprague-Grundy niyam se pair tabhi haarta hai jab dono values barabar hon. To totals ke product me se har value ke dono counts ka product ghatao.

## Code likho

Input padho, `winningPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-border-strips-extend-word-run]]

Time complexity O(26 (|A| + |B|)) hai aur extra space O(26 (|A| + |B|)) hai.

Aam galti: words ki jagah states ginna, ya 32-bit product lena.

**Khelon ke jod me Grundy values chahiye, aur suffix automaton ek jaisa khelne wale words ko saath rakhta hai.**
