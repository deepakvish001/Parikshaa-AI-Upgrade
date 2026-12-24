## Samasya

**Kam se kam rishtedaar uthao taaki row me bachi umar kabhi kam na ho.**

```text
Input               Output
6                   2
60 25 30 30 22 41
```

25, 30, 30 aur 41 rakhne par chaar ki row banti hai, aur paanch ki koi row nahi. To do log uthte hain.

## Samasya samjho

- Jo baithe rehte hain unka kram wahi rehta hai.
- Barabar umar chalti hai.
- Pehle se sahi row me kisi ko nahi uthana.

> **Note:** Kam se kam uthana matlab zyada se zyada rakhna.

## Hal tak pahuncho

### Example 1: shuru me bada vyakti

Umar 90, 20, 25, 25 lo. 90 wala rahe to uske baad koi nahi reh sakta. Wo uthe to 20, 25, 25 reh jaate hain. Jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki pehle vyakti ko rakhna hamesha achha nahi.

### Brute force

Baithne walon ka har group try karke kram check karo. 2000 logon par ye 2^2000 groups hain.

### Optimal

`keep[i]` maano vyakti i par khatam hone wali sabse lambi sahi row. Usse pehle koi bhi purana vyakti j aa sakta hai jiske liye `a[j] <= a[i]` ho, to `keep[i]` 1 plus sabse bada aisa `keep[j]` hai, warna 1. Do loops sab i ke liye ye de dete hain. Sabse badi value batati hai kitne baithe reh sakte hain, aur jawab `n` minus wo hai.

## Code likho

Input padho, `fewestToMove` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-row-ask-to-move-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: `<=` ki jagah `<` lagana, jisse barabar umar ko girna maan liya jaata hai.

**Kam se kam hatana matlab total minus pehle se sahi sabse lamba hissa.**
