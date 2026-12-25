## Samasya

**Wo sabse bada amount batao jo zyada se zyada k links wala route ek badhaye link ke saath le ja sake, aur uske sabse kam links.**

```text
Input     Output
4 4 2 5   6 2
1 2 3
2 4 6
1 3 7
3 4 1
```

Bank 1 se bank 4 ke dono route apne kamzor link par voucher lagakar 6 le jaate hain. 7 ke liye route ko do links badhane padte, ya koi link 5 jodne par bhi chhota rehta hai.

## Samasya samjho

- Amount route ke sabse kamzor link se tay hota hai, zyada se zyada ek link badhane ke baad.
- Links one-way hain, aur do banks ke beech kai ho sakte hain.
- k se zyada links wala route allowed nahi, chahe kitna bhi le jaaye.

> **Note:** Agar koi amount bheja ja sakta hai to usse chhota har amount bhi bheja ja sakta hai. Isiliye amount par search kar sakte hain.

## Hal tak pahuncho

### Example 1: ek lalchaane wala lamba route

3 banks lo, link 1 se 3 limit 4, phir 1 se 2 limit 9 aur 2 se 3 limit 9, aur `b = 0`. `k = 2` par lamba route 9 le jaata hai. `k = 1` par sirf seedha link allowed hai, to jawab 4, 1 link se.

**Kyun ye example?** Isse dikhta hai ki hop limit chhota amount lene par majboor kar sakti hai, isliye sirf widest path kaafi nahi.

### Brute force

k links tak ka har route likho aur har link par voucher aazmao. Routes exponential badhte hain, 20000 banks ke liye bahut slow.

### Optimal

Ek amount x tay karo. Link free hai agar limit kam se kam x ho, voucher maangta hai agar sirf `limit + b` x tak pahunche, warna bekaar. (bank, voucher laga) states par BFS chalao. Bank n pehli baar milna sabse kam links deta hai, jo k se zyada nahi hone chahiye. 1 aur 2 billion ke beech sabse bada theek x binary search karo. Aakhri theek x ke sabse kam links doosra number hai.

## Code likho

Input padho, `largestTransfer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:relay-transfer-limit-with-one-run]]

Time complexity O((n + m) log C) hai aur extra space O(n + m) hai.

Aam galti: har bank ka ek hi visited mark rakhna. Voucher bachakar bank par pahunchna aur kharch karke pahunchna alag haalat hain.

**Jawab monotone ho to use andaaza lagao aur badi state wale BFS se andaaza jaancho.**
