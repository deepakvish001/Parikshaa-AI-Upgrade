## Samasya

**Kaunsa lambda caller ke total mein jodta hai, apne janm ka bonus yaad rakhta hai aur apni balls ginta hai?**

```text
Input   Output
5 2     6 1
H 1 4   6
B 5     14 2
H 1 6   15 1
H 2 1   18
E 3
```

Pehla chauka 4 aur bonus 2 jodta hai, to total 6 hai. Phir bonus 5 ho jaata hai, par slot 1 ke scorer ke paas ab bhi 2 hai: uska chhakka total ko 14 banata hai, aur ye uski doosri ball hai.

## Samasya samjho

- `total` program ka hai: har scorer ko usi ek variable ko badalna hai.
- `bonus` baad mein badal sakta hai; scorer wahi value rakhta hai jo usne bante waqt dekhi.
- Ginti ek scorer ki apni hai, aur copy use saath le jaati hai.

> **Note:** lambda ki copy mein value se capture ki hui har cheez copy hoti hai.

## Hal tak pahuncho

### Example 1: do batters aur bonus badla

Bonus 3 se shuru karo. Ek scorer banao: wo 3 rakh leta hai. Bonus ko 8 kar do. Scorer chauka leta hai, to total 7 badhta hai, 12 nahi, aur call 1 return karti hai. Ab bana doosra scorer 8 rakhta hai, uska chauka 12 jodta hai aur wo bhi 1 return karta hai, kyunki uski ginti alag hai.

**Kyun ye example?** dono scorers ek hi total dekhte hain par bonus aur ginti alag alag.

### Brute force

Program slots ke saath bonus aur ginti ke arrays rakh kar khud update kar sakta hai. Chal jaata hai, par har copy aur har naye batter par dhyan dena padta hai, aur ek scorer ka data bikhra rehta hai.

### Optimal

Lambda ek object hai. Jo wo capture karta hai wo uske members hain. `&total` reference rakhta hai, isliye har call caller ka variable badalti hai. Bina `&` ke `bonus` bante waqt ki copy rakhta hai. `balls = 0` lambda ke andar naya member banata hai. Lambda apni copies default mein badal nahi sakta, isliye `mutable` chahiye. Lambda copy karne par reference, bonus aur ginti teeno copy hote hain.

## Code likho

Input padho, `makeScorer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ginti ke liye `static` variable lena. Static local us line se bane saare lambdas ke liye ek hi variable hota hai, to batters ki ginti mil jaati hai.

**Jo share karna hai use reference se capture karo, jo yaad rakhna hai use value se.**
