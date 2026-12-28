## Samasya

**Har step ke mean loss se har epoch ka asli mean loss, ek epoch ke steps aur ek step ki jagah nikalo.**

```text
Input         Output
1             3 2 1
5 2 1 2 4     2.400000 1.600000
1 2 6 1 1 4
```

Paanch rows, 2 ke batches mein, 2, 2 aur 1 rows ke batches deti hain. Epoch 1 ke totals 2, 4 aur 6 hain, kul 12, 5 rows par, yaani 2.4. 1, 2 aur 6 ka seedha average 3 hota.

## Samasya samjho

- Book ka number ek mean hai, isliye batch ka size usme chhupa hua hai.
- `keep_last` false ho to bachi rows na loss jodti hain, na gini jaati hain.
- Step number saare epochs mein chalta rehta hai aur 1 se shuru hota hai.

> **Note:** Validation loss aur accuracy mein bhi yahi dhyan chahiye. Alag batch size wale do runs ki tulna sirf asli mean se ho sakti hai.

## Hal tak pahuncho

### Example 1: das rows, ek baar mein chaar

Batches mein 4, 4 aur 2 rows hain, mean losses 1, 2 aur 8. Totals 4, 8 aur 16 hain, kul 28, aur 28 / 10 = 2.8. Seedha average 11 / 3 = 3.67 kehta hai. Step 6 ko 0 se gino to 5 hai: 5 // 3 = 1 aur 5 % 3 = 2, yaani epoch 2, batch 3.

**Kyun ye example?** Chhote batch ka loss sabse bada hai, isliye dono averages kaafi door hain.

### Brute force

Training dobara chalao aur dher se batch dar batch rows uthao. Ye sahi hai, par rows ki ginti har epoch mein phir se nikalti hai.

### Optimal

Rows ki ginti har epoch mein ek jaisi hai: har jagah `size`, aur aakhri jagah `n % size`, agar rakhne ke liye kuch bacha ho. `losses` ko har epoch ki ek row wali table mein rakho, ginti se guna karo, row mein jodo aur ginti ke sum se divide karo.

## Code likho

Input padho, `epoch_book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps) hai aur extra space O(steps) hai.

Aam galti: Rows chhodne ke baad bhi `n` se divide karna. Tab loss asli se chhota dikhta hai.

**Mean apna wazan bhool jaata hai; dobara average lene se pehle wazan wapas do.**
