## Samasya

**Program theek karo taaki wo saare cupcakes aur boxes ka daam print kare.**

```text
Input    Output
30 5 4   140
```

Box ke saath har cupcake 35 ka hai, aur 4 hain, to total 140 hai.

## Samasya samjho

- `p` har cupcake ke liye dena hai.
- `b` bhi har cupcake ke liye, kyunki har ek ka apna box hai.
- `n` cupcakes ki ginti hai.

> **Note:** Program koi error message nahi deta. Wo chalta hai aur number print karta hai, bas number galat hai.

## Hal tak pahuncho

### Example 1: teen cupcakes

Cupcake 12 ka, box 3 ka aur 3 cupcakes lo. Starter 12 + 3 * 3 = 21 nikalta hai. Haath se teen box wale cupcakes 15 + 15 + 15 = 45 ke hain.

**Kyun ye example?** Haath se chhota order banate hi dikh jaata hai ki starter galat hai.

### Brute force

Cake aur box ka daam har cupcake ke liye baar baar jod sakte ho. Sahi hai, par arithmetic ki ek line kaafi hai.

### Optimal

Starter jodne se pehle multiply karta hai, isliye sirf `b` `n` baar lagta hai. `p + b` ke aas paas brackets lagao. Tab wo jod pehle hota hai aur phir `n` se multiply.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bakery-boxed-cupcakes-wrong-to-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: program par bharosa karna sirf isliye ki wo bina error ke chalta hai.

**Jod ko multiply karna ho to jod ko brackets me rakho.**
