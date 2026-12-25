## Samasya

**Lakdi ke pulon par sabse chhoti fees nikalo jisse har sabse sasta route zyada se zyada K pul paar kare.**

```text
Input     Output
4 4 1     4
1 2 2 1
2 4 2 1
1 3 5 0
3 4 5 0
```

Gaon 1, 2, 4 wala route 4 + 2x ka hai aur 2 pul leta hai, doosra 10 ka hai bina pul ke. x = 4 se hi doosra strictly sasta hota hai.

## Samasya samjho

- Fees har paar kiye lakdi ke pul par ek baar judti hai.
- Barabar kharcha khatarnak hai: driver koi bhi sabse sasta route chun sakta hai.
- `-1` ka matlab hai ki badi se badi fees par bhi pul zyada rehte hain, ya route hi nahi hai.

> **Note:** Jo route kisi gaon par dobara jaata hai wo kabhi sabse sasta nahi hota, kyunki har lambai kam se kam 1 hai.

## Hal tak pahuncho

### Example 1: do raaste aur ek tie

Ek raasta lambai 6 aur 3 pul ka hai, doosra lambai 14 aur 1 pul ka, aur K 1 hai. Unka kharcha 6 + 3x aur 14 + x hai. x = 4 par dono 18 ke hain, to 3 pul ab bhi mumkin hain. Jawab 5 hai.

**Kyun ye example?** Jawab tie ke ek kadam baad hai, aur yahin laparwah tie handling fail hoti hai.

### Brute force

Saare routes likho aur fees ek-ek karke try karo. Routes ki ginti exponential hai, isliye ye sirf gine-chune gaon par chalta hai.

### Optimal

Do fees x < y lo. y par sabse sasta route x ke sabse kharab sabse saste route se zyada pul wala nahi ho sakta, kyunki fees badhne se zyada pul wale routes ko zyada nuksaan hota hai. To "zyada se zyada K" wali jaanch pehle false aur baad me true hoti hai, aur binary search chalta hai. Saari lambaiyon ke jod se badi fees sabse kam pul wala route zabardasti karti hai, isliye wo safe upper end hai. Ek fees ke liye pairs par Dijkstra: pehle chhota kharcha, phir zyada pul.

## Code likho

Input padho, `smallestFee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-fee-that-spares-woode-run]]

Time complexity O(m · log m · log S), S is the sum of all lengths hai aur extra space O(n + m) hai.

Aam galti: barabar kharche par kam pul wala ya pehle mila route rakhna.

**Jab sawaal "har shortest path" kahe, to tie ko worst case ki taraf todo.**
