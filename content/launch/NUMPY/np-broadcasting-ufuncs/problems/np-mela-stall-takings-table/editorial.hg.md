## Samasya

**Har column ka ek price aur har row ka ek rent ek hi expression mein kaise lagate hain?**

```text
Input   Output
1       23 73
2 2     43 13
3 4
5 1
10 20
7 7
```

Sample 1 mein prices 10 aur 20 hain, to sales row 0 mein 30, 80 aur row 1 mein 50, 20 hain. Har cell se rent 7 ghatane par 23, 73 aur 43, 13 aata hai.

## Samasya samjho

- `price` mein har column ka ek number hai, isliye uski jagah aakhri axis hai.
- `rent` mein har row ka ek number hai, isliye use shape `(m, 1)` chahiye.

> **Note:** NumPy shapes ko right se compare karta hai. Left par jo axis nahi hai use size 1 maana jaata hai.

## Hal tak pahuncho

### Example 1: do stalls aur teen items

`(2, 3)` shape ka `qty` lo. `(3,)` shape ka `price` `(1, 3)` padha jaata hai aur har row ke liye dobara use hota hai. `(2,)` shape ka `rent` `(1, 2)` padha jaata, aur 2 aur 3 match nahi karte. `rent[:, np.newaxis]` se shape `(2, 1)` ho jaati hai, aur uska ek column teeno columns ke liye use hota hai.

**Kyun ye example?** wahi do numbers kabhi fail hote hain aur kabhi chalte hain, sirf is baat se ki wo kis axis par baithe hain.

### Brute force

Har cell par do Python loops se kaam ho jaata hai. `200` cases aur `40 × 40` cells par ye 320000 dheeme steps hain, aur code idea se lamba ho jaata hai.

### Optimal

`qty.astype(np.int64) * price` likho aur phir `rent[:, np.newaxis]` ghatao. Broadcasting chhote arrays ko haath se copy kiye bina dohrata hai. `int64` mein badalna multiplication se pehle hota hai, kyunki `int32` mein wrap ho chuka product baad mein theek nahi ho sakta.

## Code likho

Input padho, `takings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * m * n) hai aur extra space O(m * n) hai.

Aam galti: `rent` ko seedha ghata dena. Square table par ye bina error ke chalta hai aur rent galat direction mein ghatata hai.

**Shapes ko right se compare karo, aur jahan ek number ek row ka ho wahan axis jodo.**
