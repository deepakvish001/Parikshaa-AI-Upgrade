## Samasya

**Do bahut lambi lists ka dot product nikaalo, jo apni non-zero entries se di gayi hain.**

```text
Input   Output
8 4 5   26
1 3
3 -2
6 4
8 5
1 10
2 7
3 6
6 2
7 9
```

Dish 1, 3 aur 6 dono lists me hain aur 30, -12 aur 8 deti hain, to total 26 hai.

## Samasya samjho

- Jo dish kisi list me nahi, uski value wahan 0 hai, to product 0 hai.
- Menu ki length `n` ek billion tak ho sakti hai, par har list me zyada se zyada 25000 entries hain.
- Entries kisi bhi kram me aati hain.

> **Note:** Jawab 2.5 * 10^12 tak ja sakta hai, isliye 64 bits chahiye.

## Hal tak pahuncho

### Example 1: mile jule kram ki do chhoti lists

Plate counts: dish 4 ka 2, dish 9 ka 5. Gains: dish 9 ka -3, dish 1 ka 8, dish 4 ka 10. Dish 4 se 20 aur dish 9 se -15, to total 5.

**Kyun ye example?** Kram alag hain, to list me position se match karna galat hota.

### Brute force

Ek list ki har entry ko doosri ki har entry se milao. Ye 625 million tak comparisons hain.

### Optimal

Lambi list map me daalo. Chhoti list par chalo aur har dish look-up karo. Mili dish `count * gain` jodti hai. Interview me aage poochte hain: sorted lists par two pointers, ya ek list bahut chhoti ho to binary search.

## Code likho

Input padho, `sparseDot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-sparse-dish-total-run]]

Time complexity O(p + q) hai aur extra space O(max(p, q)) hai.

Aam galti: saari `n` dishes par loop chalana, ya products ko 32-bit int me jodna.

**Sparse data me kaam entries ke hisaab se ho, length ke hisaab se nahi.**
