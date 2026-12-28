## Samasya

**Daam ki list ko 0 se 1 tak ke numbers mein badlo, jahan sabse sasta 0 par ho aur sabse mehenga 1 par.**

```text
Input                           Output
2                               0.000000 0.500000 0.200000 1.000000 0.000000
5                               0.000000 0.000000 0.000000
40.00 65.00 50.00 90.00 40.00
3
25.00 25.00 25.00
```

Pehli shelf 40 se 90 rupaye tak hai. Daam 50 sabse saste se 10 rupaye upar hai, aur 50 mein se 10 matlab 0.2. Doosri shelf par ek hi daam hai, isliye rule zeros deta hai.

## Samasya samjho

- Jawab ki lambai aur kram input jaisa hi hai.
- Dono sire ek se zyada baar aa sakte hain: har sabse saste item ko 0 aur har sabse mehenge ko 1 milta hai.
- Barabar daam ek alag case hai, kyunki divide karne ke liye koi farq hi nahi hai.

> **Note:** Ye un models ke kaam aata hai jo doori naapte hain. Iske bina rupaye wala column us column ko daba deta jo sirf 1 se 5 tak chalta hai.

## Hal tak pahuncho

### Example 1: biscuit ke teen packet

Daam 15, 35 aur 20. Sabse chhota 15 hai aur farq 35 - 15 = 20. Khiskane ke baad ye 0, 20 aur 5 hain. 20 se divide karne par 0, 1 aur 0.25.

**Kyun ye example?** Isme dono kadam alag dikhte hain: pehle khiskao, phir chhota karo.

### Brute force

Ek loop mein sabse chhota aur sabse bada daam dhoondo aur doosre loop mein har daam ko jagah do. Ye sahi hai, aur 50,000 daam par bhi bas do chhote chakkar lagte hain, par plain Python ek baar mein ek hi daam dekhta hai.

### Optimal

Dono sire poori shelf ke hain, isliye unhe ek hi baar nikaalo. Agar wo barabar hain, to turant zeros lauta do. Nahi to poore array se sabse chhota daam ghatao aur result ko farq se divide karo. NumPy ye har kaam saare daam par ek saath karta hai, aur naya array banata hai, isliye input waisa hi rehta hai.

## Code likho

Input padho, `zero_to_one` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf sabse bade daam se divide karna. Sabse mehenge ko tab bhi 1 milta hai, par sabse saste ko 0 nahi milta.

**Zero tak khiskao, phir farq se divide karo, aur us farq ko pehle dekh lo.**
