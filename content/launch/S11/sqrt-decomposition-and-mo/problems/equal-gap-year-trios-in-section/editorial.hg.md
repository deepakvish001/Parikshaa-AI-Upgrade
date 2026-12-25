## Samasya

**Har section aur gap ke liye barabar doori wali trio ke shuruaati saal gino.**

```text
Input          Output
6 4            4
7 3 5 11 9 1   1
1 6 2          0
1 5 4          1
1 2 2
2 6 4
```

Trays 1 se 5 me 7, 3, 5, 11, 9 hain. Gap 4 se saal 3, 7, 11 teeno hain, to 3 ek shuruaat hai. Koi aur saal nahi chalta.

## Samasya samjho

- Ginti saal `a` ki hai, coins chunne ke tareekon ki nahi.
- Gap `d` har sawaal me badalta hai.
- Teeno saal trays `l` se `r` ke andar hone chahiye.

> **Note:** `d` har baar alag hai, isliye jawab ko ek-ek coin se taaza nahi rakh sakte.

## Hal tak pahuncho

### Example 1: shift karo aur milao

Maujood saal 2, 4, 6, 7 ko line me ones likho. 2 se neeche shift karne par jagah a ka one batata hai ki a + 2 maujood hai: jagah 0, 2, 4, 5. Line ke saath AND se 2 aur 4 bachte hain. 4 se shift par jagah 0, 2, 3 hain; AND se 2 bachta hai. Sirf trio 2, 4, 6 hai.

**Kyun ye example?** Isse dikhta hai ki ek AND har shuruaati saal ke liye ek saath jawab deta hai.

### Brute force

Har sawaal par section ke saal mark karo aur har ek jaancho. 40000 trays guna 30000 sawaal, ek billion se zyada steps.

### Optimal

Sawaal Mo order me solve karo aur har saal ki ginti rakho. Set ka bit tab tak 1 hai jab tak ginti 0 se badi hai, to har move O(1) hai. Sawaal par set ko apne d aur 2d shift kiye roop ke saath AND karo aur ones gino. Bits 64 ke words me hain, to ek sawaal lagbhag 1600 word steps ka hai. Python yahi kaam ek bade integer se karta hai.

## Code likho

Input padho, `trioCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:equal-gap-year-trios-in-sectio-run]]

Time complexity O(n · √q + q · V / 64), V = 10^5 hai aur extra space O(n + V) hai.

Aam galti: ek coin ke jaane par bit saaf kar dena jabki usi saal ka doosra coin bacha ho.

**Jab pattern sawaal me diya ho, to bit set se saari values ek saath jaancho.**
