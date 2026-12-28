## Samasya

**Un do badlaav ki khoj theek karo jo sirf saath mein run todte hain, kam sawaal aur chhote load ke saath.**

```text
Input   Output
1       2 5
6 2 5
```

Chhe badlaav ke dono halves pass hote hain, isliye 2 aur 5 tabhi milenge jab dono halves ke hisse ek saath load hon.

## Samasya samjho

- `room` lagbhag aadhe badlaav jitna hai, isliye zyada tar badlaav kabhi ek saath load nahi ho sakte.
- Fail hua run kehta hai ki dono andar hain; pass hua run sirf itna ki ek bahar hai.

> **Note:** Lagbhag n²/2 pairs hain aur har jawab unhe zyada se zyada aadha karta hai. Isliye 2 · log2 n ke kareeb sawaal lagte hi hain, aur bas thode se bachte hain.

## Hal tak pahuncho

### Example 1: aath badlaav

Pair 3 aur 8, groups 12, 34, 56, 78. Loads 1234, 5678, 1256, 1278 aur 3456 pass hote hain, isliye 3478 fail hoga hi. Uski shuruaat 34 aur 347 pass hain, isliye 8 ek hai. 8 loaded rakh kar 3 fail hota hai: pair 3 aur 8 hai.

**Kyun ye example?** Pair aakhri crossing mein hai, isliye pehle paancho sawaal lag jaate hain.

### Brute force

Har pair ko akele load karo. 100,000 badlaav par ye lagbhag 5 thousand million runs hain.

### Optimal

Koi bhi do badlaav chaar mein se do groups mein hote hain, aur do groups machine mein samate hain. Paanch sawaal tay kar dete hain ki kaunse do, chhatha apne aap bachta hai. Us fail hone wale set mein lambi shuruaat fail hoti hai aur chhoti pass, isliye aadha aadha karke wo jagah milti hai jahan ye badalta hai: wahan ka badlaav pair ka baad wala hai. Use loaded rakho aur pehle wale ke liye phir aadha karo.

## Code likho

Input padho, `find_pair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n), with at most 2 · ceil(log2 n) + 3 questions hai aur extra space O(n) hai.

Aam galti: Pass hue half ko phenk dena. Do mein se ek usmein ho sakta hai.

**Galti ko do chahiye to pass hona ek ke baare mein kuch saabit nahi karta.**
