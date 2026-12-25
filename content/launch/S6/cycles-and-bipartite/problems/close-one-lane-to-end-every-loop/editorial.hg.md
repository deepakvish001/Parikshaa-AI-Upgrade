## Samasya

**Wo sabse chhote number wali lane batao jise band karne se har loop khatm ho jaaye.**

```text
Input   Output
5 6     3
4 5
1 2
2 3
3 1
3 4
4 2
```

Pehle sample me do loops hain. Sirf lane 3 dono par hai, to sirf use band karna kaam karta hai.

## Samasya samjho

- Lanes ka number input me unki jagah hai, 1 se.
- `0` matlab kuch band karne ki zaroorat nahi.
- `-1` matlab ek lane se saare loops nahi tootte.

> **Note:** Kaam karne wali lane har loop par honi chahiye, sirf ek par nahi.

## Hal tak pahuncho

### Example 1: ek lane share karne wale do loops

Lanes hain 1: 1→2, 2: 2→3, 3: 3→1, 4: 2→4, 5: 4→1. Loops points 1, 2, 3 aur points 1, 2, 4 se guzarte hain. Dono lane 1 use karte hain. Lane 1 band ho to koi loop nahi, jawab 1.

**Kyun ye example?** Lanes 2 aur 3 sirf ek-ek loop todti hain. Bas share wali lane kaafi hai.

### Brute force

`m` lanes me se har ek band karke town dobara jaancho. Yaani lagbhag 20000 lanes wale 20000 test, 4 × 10^8 steps.

### Optimal

Pehle depth-first walk se ek loop dhoondho aur har point me aane wali lane yaad rakho. Chahi gayi lane har loop par hai, to wo is loop ki lanes me se hai, zyada se zyada `n`. Unhe number se sort karo. Har ek ko chhodkar bina incoming lane wale points hatate jao. Saare points hat jaayein to koi loop nahi bacha. Pehli safalta hi jawab hai.

## Code likho

Input padho, `laneToClose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:close-one-lane-to-end-every-lo-run]]

Time complexity O(n · (n + m)) hai aur extra space O(n + m) hai.

Aam galti: sirf wo lane aazmaana jahan walk ne loop pakda. Usi loop ki doosri lane wo ho sakti hai jo saare loops share karte hain.

**Ek edge se saare cycles todne ho to sirf ek cycle ke andar dhoondho.**
