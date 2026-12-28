## Samasya

**Factors ki lambi list ka guna 1 se 10 tak ke ek number aur das ki ek power ke roop mein likho.**

```text
Input                     Output
3                         3.000000 1
3                         3.000000 -2
2.0000 30.0000 0.5000     0.000000 0
2
0.5000 0.0600
3
4.0000 0.0000 1000.0000
```

Pehla guna 30 hai, yaani 3 guna 10, isliye jawab 3 aur 1 hai.

## Samasya samjho

- `m` kabhi 1 se kam nahi hota, dahi ghate tab bhi; tab `e` negative hota hai.
- Ek bhi factor 0 ho to poora jawab `0.0` aur `0` hai.
- Jo `m` round hokar das bane, use 1 aur agli power ke saath likhte hain.

> **Note:** Float lagbhag das ki power 308 par khatam hota hai aur das ki power -324 ke neeche 0 ho jaata hai. Chances ke lambe guna bhi aise hi tootte hain.

## Hal tak pahuncho

### Example 1: teen kamzor din

Factors 0.5, 0.2 aur 0.7. Unke logarithms -0.301, -0.699 aur -0.155 hain, kul -1.155. Neeche round karke ye -2 hai. Bacha 0.845, aur das ki power 0.845 barabar 7. Isliye guna 7 guna das ki power -2 hai, yaani 0.07.

**Kyun ye example?** Sum negative hai, aur wahan neeche round karna aur decimals kaat dena ek baat nahi hai.

### Brute force

Poore numbers ko bilkul sahi guna karo aur digits gino. 100,000 dinon mein number laakhon digits ka ho jaata hai, isliye har step dheema hota jaata hai.

### Optimal

Numbers guna karne par unki das ki powers judti hain. Isliye har factor ka `log10` lo aur jodo. Sum chhota rehta hai, zyada se zyada kuch laakh. Uska floor `e` hai, aur bache hisse ki das ki power `m` hai. Sum kabhi poore number se zara sa neeche rukta hai, tab `m` das chhapta hai: use 1 karo aur `e` badhao.

## Code likho

Input padho, `curd_size` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Poora guna karne ke baad logarithm lena. Tab tak float infinity ya 0 ho chuka hota hai.

**Powers jodo, bade number ki zaroorat hi nahi padti.**
