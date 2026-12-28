## Samasya

**Har card ke marks ko unke weights se multiply karo, jodo, aur bias jod do.**

```text
Input             Output
2                 14.500000 9.500000
2 3 1.50          1.000000
2.00 0.50 -1.00
7 4 3
5 8 6
1 2 -1.00
0.25 3.00
8 0
```

Marks 7, 4, 3 aur weights 2, 0.5, −1 se 14, 2 aur −3 milte hain. Inka sum 13 hai, aur bias 1.5 use 14.5 bana deta hai.

## Samasya samjho

- `X` mein ek card ki ek row hai, aur saari rows ke weights wahi hain.
- Bias card ka hai, kisi mark ka nahi: wo ek hi baar judta hai.
- Jawab mein har row ka ek number hai, isliye uski shape `(n,)` hai.

> **Note:** Bias ki wajah se total tab bhi zero se alag ho sakta hai jab har mark zero ho. Uske bina zeros wale card ko hamesha 0 hi milta.

## Hal tak pahuncho

### Example 1: mithai chakhne wale ka card

Marks 3 aur 10, weights 2 aur −0.5, bias 4. Products 6 aur −5 hain, sum 1 hai, aur bias ke saath total 5 hai.

**Kyun ye example?** Isme ek weight negative hai, isliye dikhta hai ki ek mark total ko girata hai aur doosra uthata hai.

### Brute force

Ek loop cards par aur ek marks par chalao. Ye `n · d` multiplication hain, zyada se zyada 60,000, aur jawab sahi hai.

### Optimal

Yahi multiplications ek product mein likhe ja sakte hain. `X @ w` ki har row `w` se multiply hoti hai aur row ke saath jud jaati hai. Result ki shape `(n,)` hai, aur phir `+ b` har total ko ek baar chhoota hai. NumPy ye loops tez compiled code mein chalata hai.

## Code likho

Input padho, `card_totals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n) hai.

Aam galti: `(X * w + b).sum(axis=1)` likhna. Tab bias har product mein judta hai, isliye 3 marks wale card ko wo 3 baar mil jaata hai.

**Multiply karo, row ke saath jodo, phir bias ek baar jodo.**
