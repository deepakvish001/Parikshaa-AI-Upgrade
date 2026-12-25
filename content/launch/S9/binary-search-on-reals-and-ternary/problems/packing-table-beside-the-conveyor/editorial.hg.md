## Samasya

**Wall par aisa point chuno ki saari shelves tak ki dooriyon ka weighted sum sabse chhota ho.**

```text
Input   Output
3       10.000000000
0 3 1
8 3 1
4 0 1
```

p = 4 par dooriyan 5, 5 aur 0 hain, to total 10 hai.

## Samasya samjho

- Shelf `i`, `(x[i], y[i])` par hai; table `(p, 0)` par hai.
- `w[i]` batata hai ki wo doori kitni baar chalni hai.
- Sirf best total print hota hai, jagah nahi.

> **Note:** Jagah fraction ho sakti hai, aur total me thoda error chalta hai.

## Hal tak pahuncho

### Example 1: wall par ek heavy shelf

(0, 0) par w = 3 wali shelf aur (4, 3) par w = 1 wali shelf lo. p = 0 par total 0 + 5 = 5 hai. p = 1 par jaane se heavy shelf ka 3 kharcha badhta hai, aur doosri par 1 se kam bachat hoti hai. To p = 0 best hai aur total 5.

**Kyun ye example?** Yahan weighted average p = 1 hai, jo 7 se zyada deta hai. Isse dikhta hai ki average lena galat hai.

### Brute force

Bahut baarik grid par har jagah try karo. 2·10^4 shelves aur lakhon jagahon ke saath ye bilkul slow hai.

### Optimal

Ek shelf se (p, 0) tak ki doori upar ki taraf mudi curve hai, jise convex kehte hain. Positive weights ke saath convex curves ka sum bhi convex hota hai. Convex curve pehle girti hai, shayad thodi flat rehti hai, phir chadhti hai. To range ke ek tihai aur do tihai par do points lo. Left value chhoti ho to minimum right point ke aage nahi hai, wo hissa kaat do; warna left hissa kaato. 90 rounds ke baad range bahut chhoti ho jaati hai.

## Code likho

Input padho, `bestTableCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:packing-table-beside-the-conve-run]]

Time complexity O(n · 100) hai aur extra space O(n) hai.

Aam galti: x ka average ya median lagana. Average squared distances ke liye hai, aur median sirf wall ke saath chalne ke liye.

**Convex costs ka sum convex hota hai, to ternary search uska bottom dhoondh leta hai.**
