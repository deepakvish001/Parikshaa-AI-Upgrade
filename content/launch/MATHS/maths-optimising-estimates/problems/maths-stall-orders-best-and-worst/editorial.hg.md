## Samasya

**Har order ko apna stall do aur sabse bada aur sabse chhota total batao.**

```text
Input      Output
4 4        33 -4
3 -2 5 1
2 4 -1 3
```

Sabse bade total me chhota order chhoti kamai se milta hai. Sabse chhote total me stalls ka kram ulta ho jaata hai.

## Samasya samjho

- `a[i]` rupaye per crate hai, negative bhi ho sakta hai.
- `b[j]` crates hai, negative value crates wapas leti hai.
- Bina order wala stall 0 jodta hai.

> **Note:** Stalls orders se zyada hon to ye bhi chunna padta hai ki kaunse stalls lene hain.

## Hal tak pahuncho

### Example 1: orders se zyada stalls

Stalls -5, -1, 2, 8 kamate hain aur orders -3 aur 4 hain. Sabse bade total ke liye -3, -5 ko aur 4, 8 ko jaata hai: 15 + 32 = 47. Sabse chhote ke liye -3, 8 ko aur 4, -5 ko: -24 - 20 = -44.

**Kyun ye example?** Dono jawab sorted stalls ke dono ends ko ulte tareeke se use karte hain.

### Brute force

Har order ke liye alag stall chunne ka har tareeka try karo. Ye factorial ki tarah badhta hai aur das stalls ke baad kaam nahi karta.

### Optimal

Do orders `u < v` lo, stalls `p > q` par, `u` `p` par. Swap karne se total `(v - u)(p - q)` badalta hai, jo positive hai. To best plan me bade orders badi kamai par hote hain: yahi rearrangement inequality hai. Saath me, negative order kisi free stall se bade stall par kabhi khush nahi, aur positive order chhote par kabhi nahi. To sort karne ke baad `k` negative orders `k` sabse chhote stalls lete hain aur baaki sabse bade. Sabse chhota total palte sign wale orders ka sabse bada total hai, sign wapas palat kar.

## Code likho

Input padho, `bestAndWorst` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-stall-orders-best-and-wo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf sabse bade stalls lena, ya 32 bits me multiply karna.

**Products ka sabse bada sum chahiye to dono ko ek tarah sort karo aur negatives ko neeche wala end do.**
