## Samasya

**Pata karo ki spread table rows ko kitna achha batata hai, aur ye fit uske har cell ke saath kaise badalta hai.**

```text
Input   Output
1       -1.918938533
2 1     0.500000000
1
1
3
1
```

Average squared doori 2 hai aur spread 1. Doori wala hissa 2 ki taakat se bada spread chahta hai, determinant wala 1 ki taakat se chhota; farq ka aadha 0.5 hai.

## Samasya samjho

- Mirror cells yahan alag variables hain, isliye kuch bhi double nahi hota.
- Dooriyan diye hue `mu` se naapi jaati hain.
- `G` phir bhi symmetric hai, kyunki `S` symmetric hai.

> **Note:** Slope theek tab 0 hota hai jab table centre ke aas paas ke average scatter ke barabar ho. Isiliye scatter hi sabse achhi table hai.

## Hal tak pahuncho

### Example 1: ek reading, haath se

Rows 0 aur 6, centre 0, spread 9. Average squared doori 18 hai. Inverse 1/9 hai, isliye slope 18/81 minus 1/9 ka aadha hai, yaani 0.0556. Ye 0 se upar hai: spread ko 18 ki taraf badhna chahiye.

**Kyun ye example?** Ek reading mein tables seedhe numbers ban jaati hain aur dono hisson ki ladaai aasani se dikhti hai.

### Brute force

Determinants kholo aur har row ke liye har cell jodo. Determinants ka kaam factorial ki tarah badhta hai, isliye das readings bhi bahut zyada hain.

### Optimal

Log-determinant ka slope $S^{-1}$ hai. Doori wale hisse mein table ka badlaav $D$ inverse ko $-S^{-1} D S^{-1}$ se badalta hai, jo aage ke minus ke baad plus sign ke saath $S^{-1} C S^{-1}$ deta hai. Saari rows ke liye ek baar solve karke $y_i = S^{-1}(x_i - \mu)$ lo; $y_i y_i^\top$ ka average pehla hissa hai. Inverse ghatao aur aadha karo.

## Code likho

Input padho, `fit_and_slope` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3) hai aur extra space O(n d + d^2) hai.

Aam galti: Determinant ka log lena. 0.00001 spread wali 100 readings mein determinant lagbhag 1 bata 500 digits wala number hai, jise computer 0 likhta hai.

**Table ko do hisse kheenchte hain, scatter bahar ki taraf aur determinant andar ki taraf.**
