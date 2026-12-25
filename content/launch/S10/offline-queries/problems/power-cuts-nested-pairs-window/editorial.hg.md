## Samasya

**Window ke andar fit hone wale nested power cut pairs gino.**

```text
Input   Output
4 2     4
2 9     1
1 12
10 11
3 5
1 12
2 10
```

Window 1..12 me sabse lamba cut teen cuts chhupata hai aur 2..9 ek, to 4 pairs. Window 2..10 me lamba cut aur 10..11 nahi rehte.

## Samasya samjho

- Pair ke dono cuts window me hone chahiye.
- Overlap aur andar chhupna alag baat hai.
- Ek cut kai doosron ke andar ho sakta hai.

> **Note:** Agar A window me hai aur B, A ke andar hai, to B bhi window me hai. To sirf A check karna hai.

## Hal tak pahuncho

### Example 1: teen cuts, ek do ke andar

1..10, 2..6 aur 3..5 lo. Sabse baad wale start se sweep karo. 3..5 aata hai aur 0 dhakta hai. 2..6, 1 dhakta hai. 1..10, 2 dhakta hai. Window 2..8 starts 2 aur 3 aur 8 tak ke ends leti hai, jod 1. Window 1..10 teeno leti hai, jod 3.

**Kyun ye example?** Isse dikhta hai ki har pair ek hi baar, bahar wale cut par gina jaata hai.

### Brute force

Har window ke andar saare pairs check karo: badi windows me har window par karodon checks.

### Optimal

Har cut ko uske andar chhupe cuts ki ginti do; jawab window wale cuts par jod hai. Chhupa cut baad me shuru hota hai, to starts bade se chhote sweep karo. Ends par pehla Fenwick tree chhote end wale jude cuts ginta hai. Wo number doosre tree me cut ke apne end par rakha jaata hai. Window tab poochhi jaati hai jab saare starts >= L jud jaayein, aur R tak ke ends ka prefix padhti hai. Ends sort karke compress hote hain.

## Code likho

Input padho, `nestedPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:power-cuts-nested-pairs-window-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: dono cuts ko window se alag alag check karna, ya chhupe cuts ko ek hi baar ginna.

**Pair ka wo ek member dhoondho jo tay karta hai ki pair ginna hai ya nahi.**
