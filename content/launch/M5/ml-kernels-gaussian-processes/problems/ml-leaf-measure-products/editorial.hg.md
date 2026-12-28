## Samasya

**Har patti ke liye aise naye columns nikaalo jinka seedha dot product har jode ke liye `(x·z + c)^2` ke barabar ho.**

```text
Input        Output
2            1.000000 4.000000 2.828427 2.000000 4.000000 2.000000
2 2 2.0000   9.000000 1.000000 4.242641 6.000000 2.000000 2.000000
1.00 2.00    9.000000 -3.000000 0.500000
3.00 1.00
1 1 0.5000
-3.00
```

Pehli patti (1, 2) ko c = 2 ke saath squares 1 aur 4, product 2 gune 1.414214, naap gune 4 ka root, aur 2 milte hain.

## Samasya samjho

- `d` naap hon to `d` squares, `d(d-1)/2` products, `d` seedhe columns aur ek constant hota hai.
- Ek patti ke columns sirf us patti aur `c` se bante hain, kisi doosri patti se nahi.
- `c = 0` ho to aakhri columns zero hain, par print phir bhi hote hain.

> **Note:** Kernel isi wajah se kaam ka hai. Chhota formula har jode par `d` steps leta hai, jabki columns `d` ke square ki tarah badhte hain.

## Hal tak pahuncho

### Example 1: ek patti doosri ke saamne

x = (2, 1), z = (1, 3), c = 1 lo. Formula (2 + 3 + 1)^2 = 36 deta hai. Squares 4·1 + 1·9 = 13 dete hain. Products 2·(2·3) = 12 dete hain. Seedhe naap 2·(2 + 3) = 10 dete hain. Constant 1 deta hai. Kul 36.

**Kyun ye example?** Isme chaaron tarah ke term hain aur koi zero nahi, isliye galat factor turant dikh jaata hai.

### Brute force

Naapon ke saare ordered jode likho, c ke root ko ek aur naap maan kar, aur barabar products mila do. Ye sahi hai, par ek baar mein ek patti aur ek joda hi dekhta hai.

### Optimal

Square kholo: `(Σ x_i z_i)^2 + 2c Σ x_i z_i + c^2`. Pehle hisse mein har square ek baar aur har joda i < j do baar aata hai. Sum ka factor f dono pattiyon se aana chahiye, isliye har ek ko √f milta hai. Isse 1, √2, √(2c) milte hain, aur constant ke liye c square ka root, yaani c. NumPy jode do index arrays se banata hai.

## Code likho

Input padho, `leaf_columns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2) hai aur extra space O(n d^2) hai.

Aam galti: Poora factor 2 columns mein daal dena. Dono pattiyan use laati hain, isliye dot product mein 4 aa jaata.

**Sum mein jo f hai, wo har column mein √f hai.**
