## Samasya

**Items ki details kul size ke andar rakho, zaroorat par sabse der se unused hatao.**

```text
Input      Output
10 6       0
S 1 50 4   0
S 2 60 5   50
L 1        1
S 3 70 6   -1
L 2        50
L 1
```

Item 1 aur 2 milkar 9 units lete hain. Item 1 lookUp hota hai. Item 3 ko 6 chahiye, total 15 hota hai, aur item 2 sabse purana hai, to wo hatta hai. Total 10 ho jaata hai jo fit hai.

## Samasya samjho

- `S item price size` rakhta ya badalta hai aur kai items hata sakta hai.
- `L item` price lautata hai aur use gina jaata hai.
- Limit kul size par hai, items ki ginti par nahi.

> **Note:** Total `space` ke barabar ho to theek hai.

## Hal tak pahuncho

### Example 1: item badalne wala save

Space 6 lo, item 1 size 4 se save karo, phir item 1 ko size 2 se. Total 2 hai, 6 nahi. Ab size 4 wala item 2 bina kuch hataye aa jaata hai.

**Kyun ye example?** Isse dikhta hai ki purana size pehle ghatana zaroori hai.

### Brute force

List rakho, usme dhoondho aur har badlav ke baad saare sizes dobara jodo. 20000 items par ye karodon steps hain.

### Optimal

Map, aakhri use ke kram wali chain aur kul size rakho. Save par is item ki purani entry total aur chain se hatao, nayi naye sire par jodo, phir jab tak total `space` se zyada ho purane sire se hatao.

## Code likho

Ek `PriceMemory` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:billing-machine-price-memory-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: jahan `while` chahiye wahan `if` lagana, ya purana size total me chhod dena.

**Item ek hi baar nikal sakta hai, isliye loop kul milakar sasta hai.**
