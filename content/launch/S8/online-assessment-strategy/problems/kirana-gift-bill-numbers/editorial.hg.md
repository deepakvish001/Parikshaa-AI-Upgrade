## Samasya

**Har gift mark ke liye pehla bill batao jahan total sales us tak pahunchti hai.**

```text
Input       Output
3 3         2 2 -1
50 20 80
60 70 151
```

Bills ke baad totals 50, 70, 150 hain. Mark 60 aur 70 ka jawab bill 2 hai. Mark 151, 150 se bada hai, to -1.

## Samasya samjho

- Total pehle bill se gina jaata hai, pichhle gift se nahi.
- Mark ke barabar pahunchna kaafi hai.
- Totals `int` ki range se bahut aage jaate hain.

> **Note:** Positive amounts se totals lagataar badhte hain. Isi wajah se search ho sakti hai.

## Hal tak pahuncho

### Example 1: ek chhota din jisme ek bada bill hai

Bills `4 1 9 2` se totals `4 5 14 16` bante hain. Mark 5 ka jawab bill 2. Mark 6 ka bill 3. Mark 17 ka -1.

**Kyun ye example?** Isme exact hit, usse ek upar ki value aur kabhi na milne wala mark, teeno hain.

### Brute force

Har gift ke liye pehle bill se chalo. 30000 gifts guna 40000 bills, ek billion se zyada additions, to time out. Phir bhi chhote tests par partial score mil jaata hai.

### Optimal

`total[i]` ek baar nikaalo. Mark `t` ke liye positions 1 se n+1 me pehla total dhoondo jo kam se kam `t` ho. Position n+1 ka matlab hai koi bill kaafi nahi.

## Code likho

Input padho, `giftBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kirana-gift-bill-numbers-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: totals `int` me rakhna. Ek billion ke teen bill hi use overflow kar dete hain.

**"Total pehli baar kab pahunchta hai" wale sawaal aksar ek array aur binary search hain.**
