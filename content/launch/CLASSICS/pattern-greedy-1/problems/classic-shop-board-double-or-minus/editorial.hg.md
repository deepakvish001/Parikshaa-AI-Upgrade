## Samasya

**`x` ko `y` banane ke liye kam se kam presses batao.**

```text
Input   Output
3 23    4
```

Teen Double se 3 se 24 banta hai, aur ek Minus se 23. Ye 4 presses hain, aur teen me ye nahi ho sakta.

## Samasya samjho

- Double number ko 2 se multiply karta hai.
- Minus use 1 kam karta hai.
- Jab `y`, `x` se upar nahi, to sirf Minus kaam ka hai.

> **Note:** Ulta dekhne par choice tay hai: odd number double se nahi ban sakta, to uska aakhri press Minus tha.

## Hal tak pahuncho

### Example 1: beech me Minus ka press

5 se 8 ke liye 8 se ulta chalo: even hai, to 4 ban jaata hai. Ab 4, 5 se neeche hai, aur ek Minus gap bhar deta hai. Jawab 2 hai: Minus se 4 banao, phir Double se 8.

**Kyun ye example?** Pehle double karne par 10 banta hai aur 3 presses lagte hain, to order se fark padta hai.

### Brute force

Double presses ki har ginti try karo. Double se pehle dabaya gaya Minus zyada hatata hai, to bade wale pehle use karo. Ye tez hai, par idea ulta chalne se mushkil dikhta hai.

### Optimal

`y` se presses ulte karo. Odd `y` Minus se hi aaya hoga, to 1 jodo. `x` se upar wale even `y` ko aadha karo: do baar 1 jodkar aadha karna 3 presses leta hai, jabki aadha karke 1 jodna usi result ke liye 2 leta hai. Jab `y`, `x` se upar na rahe, to bas `x - y` ones jodna bachta hai.

## Code likho

Input padho, `fewestPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shop-board-double-or-m-run]]

Time complexity O(log y) hai aur extra space O(1) hai.

Aam galti: pehle tab tak double karna jab tak board `y` se aage na nikal jaaye, aur phir Minus dabana. Pehle dabaya gaya har Minus double ke baad bahut zyada kaam ka hota hai.

**Jab aage ki choice saaf na ho, to target se ulta chal kar dekho.**
