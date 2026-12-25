## Samasya

**Menu ke hisaab se counter aur mithai ka kul dabbon wala board kaise banate hain?**

```text
Input           Output
1               2
3 2             gate 2 0
barfi ladoo     north 5 4
north ladoo 4
gate barfi 2
north barfi 5
```

Teen bill lines mein do counters hain. `gate` ki koi ladoo line nahi, isliye wo cell 0 se bhara hai.

## Samasya samjho

- Board ki row wo counter hai jiska kam se kam ek bill hai.
- Columns menu se aate hain, bills se nahi.

> **Note:** ek cell mein kai lines gir sakti hain, aur unhe jodna zaroori hai.

## Hal tak pahuncho

### Example 1: jo mithai kisi ne nahi li

Menu halwa, peda lo aur do lines: counter `a` 3 peda bechta hai, phir 2 aur peda. Pivot table ko ek counter aur ek mithai dikhti hai, isliye ek hi cell hai, `5`. Halwa ka column hai hi nahi. Menu se reindex karne par halwa 0 se bhar kar judta hai aur pehle aata hai, to `a 0 5`.

**Kyun ye example?** isse dikhta hai ki pivot table ki fill value wo column nahi bana sakti jiska kisi line mein zikr nahi.

### Brute force

Counter aur mithai par totals ki dictionary, menu ke saamne print karna, sahi aur tez hai. pandas mein yahi kaam pivot table karti hai, isliye loop ki zaroorat nahi.

### Optimal

`pivot_table(index="counter", columns="sweet", values="boxes", aggfunc="sum", fill_value=0)` dono keys se lines group karti hai, har group jodti hai aur totals table mein rakhti hai. `fill_value` bina line wale counter aur mithai ke jode ko bharta hai. Phir `reindex(columns=menu, fill_value=0)` na biki mithaiyan jodta hai aur order pakka karta hai.

## Code likho

Input padho, `sales_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + c m) hai aur extra space O(n + c m) hai.

Aam galti: `aggfunc` chhod dena, jisse har cell mein total ke badle bill ka average aata hai.

**Pivot table sirf wahi dikhati hai jo data mein hai; board ko jo chahiye uske liye reindex karo.**
