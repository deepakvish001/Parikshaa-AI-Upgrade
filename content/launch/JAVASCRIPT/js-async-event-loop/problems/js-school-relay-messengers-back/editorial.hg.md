## Samasya

**Har student agle ko kaise call kare aur sahi round mein report kare?**

```text
Input                 Output
1 2                   asha out
red 2 asha 0 ravi 1   ravi out
                      all sent
                      ring 1
                      ring 2
                      asha back 1
                      red done 2
```

Asha `out` likhti hai, uska koi wait nahi aur wo usi pal Ravi ko call karti hai. Ravi ek baar rukta hai. Bell ki pehli ring chalti hai, phir Ravi return karta hai, jisse Asha ek round baad jaagti hai, `ring 2` ke baad.

## Samasya samjho

- Jab tak wait zero hain, calls code ke ek hi run mein neeche utarti jaati hain.
- Lautne ka har level apna round leta hai.

> **Note:** lautne wala number neeche wale students ki ginti hai, unke naam nahi.

## Hal tak pahuncho

### Example 1: bina wait ke teen ki line

Teen students, sabka `wait` 0. Teeno `out` lines call ke dauraan hi likhi jaati hain. Aakhri turant `1` return karta hai. Beech wale ko phir bhi ek round lagta hai, wo `back 1` likhkar `2` return karta hai. Tab jaakar pehla ek round baad jaagta hai aur `back 2` likhta hai.

**Kyun ye example?** poori ho chuki call ko bhi ek round await karna padta hai, aur ye rounds level dar level judte hain.

### Brute force

Ek loop saare wait jod kar utni baar ruk sakta hai aur saari `back` lines ek saath likh sakta hai. Words sahi aate hain, par baaki houses aur bell ki lines in ke beech apni jagah kho deti hain.

### Optimal

Function ko khud ko call karne do. Wo apni `out` line likhta hai, loop mein rukta hai, line ke ant par `1` return karta hai, warna agle student ki call ko await karta hai. Async function promise return karta hai, aur use await karne par kaam us promise ke resolve hone ke ek microtask baad aage badhta hai. Isliye jawab har round ek level upar chadhta hai.

## Code likho

Input padho, `relay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total waits) hai aur extra space O(total students) hai.

Aam galti: rukne se pehle agle student ko call karna, ya seedhe return mein `await` jod dena.

**Lautte waqt har await ek aur round hai.**
