## Samasya

**Signal me complete maps gino aur batao ki aakhri map ko abhi kitne zero chahiye.**

```text
Input           Output
7               2 2
4 0 0 0 9 7 0
```

Pehle teen numbers ek map band karte hain, chautha ek khaali map hai, aur 9 7 0 teesre map ko do khaali jagahon ke saath khula chhodta hai.

## Samasya samjho

- Positive number station hai, aur `0` wo line jo nahi hai.
- Station ke baad uski poori left side aur phir poori right side aati hai.
- Maps ek ke baad ek aate hain, to purana poora hote hi naya shuru hota hai.

> **Note:** Koi tree banana nahi padta. Sirf khuli jagahon ki ginti maayne rakhti hai.

## Hal tak pahuncho

### Example 1: ek poora map aur ek khula map

6 0 0 8 0 lo. Station 6 do jagah kholta hai aur do zero unhe bharte hain, to ek map poora. Station 8 do jagah kholta hai aur ek zero unme se ek bharta hai. Jawab 1 map aur 1 aur zero.

**Kyun ye example?** Isse dikhta hai ki bina kisi nishaan ke ek map kahan khatam hota hai aur agla kahan shuru.

### Brute force

Har map ko recursive function se padho aur gino ki input kitni baar kam padta hai. Ye chalta hai, par 100000 stations ki lambi chain ise bahut gehra kar deti hai.

### Optimal

Intezaar wali jagahein socho. Naya map 1 ka intezaar karta hai. `0` ek jagah bharta hai, to ginti ek ghatti hai. Station ek jagah bharta hai aur do kholta hai, to ginti ek badhti hai. Ginti zero hote hi ek map poora hai aur agla number naya shuru karta hai. Ant me jo bacha, utne zero chahiye.

## Code likho

Input padho, `readMaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-branch-maps-back-to-run]]

Time complexity O(m) hai aur extra space O(1) hai.

Aam galti: us `0` ko chhod dena jo tab aaye jab kisi ka intezaar na ho. Wo `0` ek khaali map hai aur ginna zaroori hai.

**Preorder record kahan khatam hota hai, ye jaanne ke liye ek counter kaafi hai.**
