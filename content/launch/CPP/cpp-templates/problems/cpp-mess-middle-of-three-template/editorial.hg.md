## Samasya

**Kaunsa ek function order mein teen values ki doosri value deta hai, har us type ke liye jisme `<` hai?**

```text
Input               Output
3                   6
i 4 9 6             dal
w dal rice curd     13:0
t 13 0 8 30 20 15
```

Order mein `4 9 6` banta hai `4 6 9`, to jawab `6` hai. Words bante hain `curd dal rice`, to jawab `dal`. Times bante hain `8:30`, `13:0`, `20:15`.

## Samasya samjho

- Same function teen types ke saath call hota hai, aur unme se ek tumhare code ke baad declare hota hai.
- Values par sirf `<` use kar sakte ho.

> **Note:** `middleOf` ke andar `T` wahi type hai jo call mein aaya hai.

## Hal tak pahuncho

### Example 1: pehli do se chhoti value

`5 8 2` lo. Copy karo `x = 5`, `y = 8`, `z = 2`. Kya `y < x`? Nahi. Kya `z < y`? Haan, to swap: `y = 2`, `z = 8`. Kya `y < x`? Haan, to swap: `x = 2`, `y = 5`. Beech wala `5` hai.

**Kyun ye example?** sabse chhoti value aakhir mein thi, phir bhi apni jagah pahunch gayi.

### Brute force

`int` ke liye ek function, `string` ke liye ek aur times ke liye ek likho. Body same hai, to har galti teen jagah theek karni padegi, aur yahan teesra to `Clock` banne se pehle likh bhi nahi sakte.

### Optimal

Body ko `template <class T>` ke baad ek baar likho. Jab program `middleOf(a, b, c)` call karta hai, compiler `a`, `b`, `c` ka type dekhkar wahi version banata hai. Ise deduction kehte hain. Teen compare aur swap steps teen values ko sort kar dete hain, barabar values ho tab bhi, aur doosri return hoti hai.

## Code likho

Input padho, `middleOf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ye check karna ki koi value baaki do ke strictly beech mein hai; `5 5 9` mein aisi koi value nahi.

**Template ek body hai jisme type ki jagah khaali hai, aur call us jagah ko bharti hai.**
