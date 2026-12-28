## Samasya

**Noise wala ek training step lo, table ki har run ka privacy bill nikalo, aur wo row dhoondho jo apni hi settings se nahi nikalti.**

```text
Input                     Output
1                         0.76250000 -1.08750000
2 2 4 1.0 2.0 0.5         0.97970523 1.99941046 1.25857474
1.0 -1.0                  2 2.64497176
0.5 -0.25
3.0 4.0
0.3 0.4
3 0.0000100
1000 1000 5.00 1 0.98
1000 1000 5.00 4 3.92
60000 600 4.00 100 1.26
```

Pehli do rows poore lots wali runs hain, ek step aur chaar steps lambi. Kisi ne ek step ke 0.98 ko 4 se guna karke 3.92 chhaap diya. Keemat sirf ek hi order par judti hai, aur chaar steps ke liye sabse achha order chhota hai: sahi bill 2.00 hai.

## Samasya samjho

- Step mein lot size ummeed wala hai, aaye hue records ki ginti kabhi nahi.
- Table epochs deti hai; bill ko steps chahiye.
- Noise multiplier kaatne wali lambai ka guna hai.

> **Note:** Zyada noise ya lot mein aane ka kam chance bill ghatata hai. Bill C par nahi tikta, kyunki noise uske saath badhti hai.

## Hal tak pahuncho

### Example 1: poore lots wali ek run

q = 1, σ = 2, 4 steps, δ = 0.001 lo. Tab ρ α/8 hai, isliye 4 steps α/2 lete hain, aur log(1/δ) 6.908 hai. Order 4 deta hai 2 + 2.303 = 4.303, order 5 deta hai 2.5 + 1.727 = 4.227, order 6 deta hai 3 + 1.382 = 4.382. Bill 4.227 hai. Akele ek step ke liye order 8 sabse achha hota: 1 + 0.987 = 1.987.

**Kyun ye example?** Isme dikhta hai ki run lambi hone par sabse achha order 8 se 5 par aata hai.

### Brute force

Har bill ko orders aur terms ke nested loops mein likho, whole binomial numbers ke saath. Numbers sahi hain; par noise multiplier ki khoj har table ke liye ye sab darjanon baar dohraati hai.

### Optimal

Sab kuch logarithms mein rakho. Har order aur k ke liye binomial number, dono powers aur exponent ke logarithms jodo; sabse bade ko bahar nikalo, taaki koi exponential overflow na ho; ek table saare orders ke kaam aati hai. T se guna karo, δ ki keemat jodo, phir sabse chhota lo. Galat row wo hai jiska apni printed value se gap sabse bada hai. σ badhne par ε ghatta hai, isliye 0.3 se 60 ke interval ko lagbhag 60 baar aadha karne par noise multiplier milta hai.

## Code likho

Input padho, `audit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m p + rows · 64^2 · 60) hai aur extra space O(m p + 64^2) hai.

Aam galti: Pehle ek step ko ε mein badalna aur phir T se guna karna. Tab δ ki keemat, ya galat order, har step par chukana padta hai.

**Fixed order par jodo, order sabse ant mein chuno.**
