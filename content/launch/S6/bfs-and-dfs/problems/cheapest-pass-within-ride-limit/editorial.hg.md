## Samasya

**Wo sabse chhota pass level batao jisse island n zyada se zyada k rides door ho.**

```text
Input   Output
5 6 2   7
1 2 3
2 3 3
3 5 3
1 4 7
4 5 6
2 5 9
```

3 sasti ferries wala route lamba hai. Route 1, 4, 5 me 2 rides hain aur sabse bada level 7. 7 se chhote pass se 2 rides ka route nahi milta.

## Samasya samjho

- Pass apne level tak ki saari ferries allow karta hai.
- Gopal par do seemayein hain: ferries ka level aur rides ki ginti.
- Jawab kisi ferry ka level hi ho sakta hai, n = 1 wale 0 ke alawa.

> **Note:** Pehle sasti ferries lene se bahut lamba route mil sakta hai.

## Hal tak pahuncho

### Example 1: sasta lamba raasta aur mehenga chhota raasta

Level 2 ki 1-2, 2-3, 3-4 aur level 8 ki 1-4 lo, k = 2. Level 2 par 3 rides, zyada. Level 8 par 1 ride. To jawab 8.

**Kyun ye example?** Jo sabse chhota level dono islands ko jodta hai, wo yahan jawab nahi hai.

### Brute force

Sabse chhote se har level ko poori queue search se try karo. 40000 alag levels par ye ek billion se zyada steps hain.

### Optimal

Agar level L chalta hai to har bada level bhi chalta hai, kyunki koi ferry nahi ghatti. To sorted levels par binary search karo. Ek level ke liye island 1 se queue search chalao jo bade level wali ferries chhod de, aur dekho ki island n zyada se zyada k rides par hai. -1 wala case pakadne ke liye pehle sabse bada level check karo.

## Code likho

Input padho, `cheapestPass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-pass-within-ride-limi-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: sirf islands jodne wala sabse chhota level dhoondhna aur k bhool jaana.

**Jab bada budget sirf madad kare, to budget par binary search karo.**
