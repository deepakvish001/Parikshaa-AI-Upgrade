## Samasya

**Moves ke wo lagatar hisse gino jinka total change zero se kam hai.**

```text
Input       Output
4           6
3 -5 2 -1
```

Heights 0, 3, -2, 0, -1 hain. Sinking stretch wo pair hai jisme baad wali height pehle wali se neeche ho. Aise chhe pairs hain, to jawab 6 hai.

## Samasya samjho

- Har stretch do heights ka pair hai: uske pehle wali aur uske baad wali.
- Barabar heights nahi ginte.
- Jawab karib 5 billion ho sakta hai, jo 32 bits me nahi aata.

> **Note:** Pehli height 0 hai, kisi bhi move se pehle. Use mat chhodo.

## Hal tak pahuncho

### Example 1: ek dive aur wapsi

Moves 2, -3, 1 lo. Heights 0, 2, -1, 0 hain. Baad me neeche wale pairs: 0 aur -1, 2 aur -1, 2 aur 0. To teen stretches sink karte hain.

**Kyun ye example?** Isme doobne wale pairs bhi hain aur barabar height wala pair 0 aur 0 bhi, jise ginna nahi hai.

### Brute force

Har move se shuru karke agle moves jodte jao aur har negative sum gino. 100000 moves ke liye ye karib 5 billion additions hain.

### Optimal

Changes ko running sum se heights me badlo. Ab wo pairs gino jahan pehli height badi hai. Merge sort ye karta hai: right half ki value left half khatam hone se pehle aaye, to left ki saari bachi values badi hain, unki ginti jodo.

## Code likho

Input padho, `sinkingStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:submarine-stretches-that-end-d-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: merge me `<=` lagana. Tab barabar heights bhi gini jaati hain, jabki unka sum zero hai.

**Stretch ka sum do prefix sums ka fark hai, to stretches ginna pairs ginna ban jaata hai.**
