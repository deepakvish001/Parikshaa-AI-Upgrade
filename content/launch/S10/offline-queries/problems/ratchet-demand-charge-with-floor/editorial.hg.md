## Samasya

**Din l se r tak ratchet charge jodo, jo f se neeche kabhi nahi.**

```text
Input       Output
5 3         23
3 6 2 8 4   21
1 4 1       13
1 3 7
3 4 5
```

Loads 3, 6, 2, 8 se charges 3, 6, 6, 8. f = 7 par din 1 se 3 ka kharcha 7. Din 3 se f = 5: pehle 5, phir 8.

## Samasya samjho

- Din ka charge sawaal ke start din par depend karta hai.
- `f` sirf saste dino ko uthata hai.
- Total 32 bits se bada ho sakta hai.

> **Note:** l ek din left khiske to naya load apne baad ke chhote steps ko nigal leta hai. Yahi stack hai.

## Hal tak pahuncho

### Example 1: beech me ek ooncha din

Din 1 se loads 4, 2, 7, 3 lo: charges 4, 4, 7, 7. Stack me din 1 aur 3 hain, steps 4 x 2 aur 7 x 2. r = 3 par pehli step poori aur doosri ka ek din: 8 + 7 = 15. f = 5 par pehle do din 5, 5 ho jaate hain aur total 17.

**Kyun ye example?** Isse step ke andar ka cut aur floor ka asar dikhta hai.

### Brute force

Har sawaal ke saare din chalo: 900 million steps tak.

### Optimal

Sawaalon ko l ke kram me n se neeche answer karo. Stack me l, uska next greater din, aur aage. Har entry ek flat step hai, aur neeche se running total poori steps ka jod deta hai. r wali step dino par binary search se milti hai. Ratchet sirf badhta hai, to f se saste din shuru ka hissa hain: wo stack ke pehle f se bade load par khatam hota hai, doosri binary search se. Us hisse me har din f.

## Code likho

Input padho, `demandBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ratchet-demand-charge-with-flo-run]]

Time complexity O(n + q log n) hai aur extra space O(n + q) hai.

Aam galti: poore total aur f guna dino me se max lena. Floor din-din lagta hai.

**Running maximum ek seedhi hai, aur monotonic stack wahi seedhi hai.**
