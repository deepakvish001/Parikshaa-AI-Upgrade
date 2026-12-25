## Samasya

**Batao ki Chhotu aise jumps se aakhri patthar tak pahunch sakta hai ya nahi jo har baar zyada se zyada ek step badalte hain.**

```text
Input            Output
7                YES
0 1 3 4 6 9 13
```

Wo 0, 1, 3, 6, 9, 13 par jaata hai, jumps 1, 2, 3, 3, 4 hain, aur har ek pichle se zyada se zyada ek alag hai.

## Samasya samjho

- Positions hi patthar hain, unke beech khade hone ki koi jagah nahi.
- Pehla jump theek 1 step ka hai.
- Chhotu aage kya kar sakta hai, ye patthar aur pichle jump dono par nirbhar hai.

> **Note:** Wahi patthar ek pichle jump ke saath doosre se zyada kaam ka ho sakta hai. Isliye sirf patthar state ke liye kaafi nahi.

## Hal tak pahuncho

### Example 1: ek patthar jahan do tareekon se pahunchte hain

Patthar 0, 1, 3, 4, 6 lo. Patthar 6 par 4 se 2 step me aur 3 se 3 step me pahuncha ja sakta hai. Dono lengths rakhi jaati hain, kyonki aage inme se sirf ek kaam aa sakti hai.

**Kyun ye example?** Har patthar par sirf ek length rakhne se aage zaroori raasta bhool jaata.

### Brute force

Har patthar se teeno lengths baar baar try karo. Paas paas khade pattharon par raaste bahut baar double hote hain, to 2000 patthar namumkin hain.

### Optimal

Patthar `i` ke liye har pehle wale patthar `j` ko dekho aur `d` unke beech ka gap rakho. Agar `j` par `d - 1`, `d` ya `d + 1` se pahuncha ja sakta hai, to `d` se `i` par utar sakte hain. Patthar 0 length 0 se shuru hota hai, to wahan se sirf 1 mumkin hai. Aakhri patthar ke paas koi bhi length ho to jawab yes hai. Zyada se zyada `n²` jode hain, lagbhag 40 lakh.

## Code likho

Input padho, `canCross` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-river-stones-changing-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: har baar sabse lamba jump lena, ya ek patthar ke liye sirf ek length rakhna.

**Jab agli chaal is par nirbhar ho ki tum kaise aaye, to use state me daalo.**
