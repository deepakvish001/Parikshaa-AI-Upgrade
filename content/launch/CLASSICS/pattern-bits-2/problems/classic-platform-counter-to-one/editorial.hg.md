## Samasya

**Har number ke liye batao ki use 1 tak lane me kam se kam kitne press lagte hain.**

```text
Input   Output
1       7
41
```

41 odd hai aur 01 par khatam hota hai, isliye neeche 40 par jata hai. Phir aadha hote hue 5, neeche 4, aur do baar aadha.

## Samasya samjho

- Even number ka ek hi move hai, aadha karna.
- Odd number ke do moves hain, aur chunaav aage asar karta hai.
- Number 1 ko koi press nahi chahiye.

> **Note:** 15 ko haath se try karo. Neeche jaane me chhe press, upar jaane me paanch.

## Hal tak pahuncho

### Example 1: ek number jise upar jana padta hai

11 lo, binary 1011. Ye 11 par khatam hota hai, to upar 12 par jao. Aadha karke 6 aur phir 3. 3 par neeche 2, phir aadha 1. Kul paanch press.

**Kyun ye example?** Isme dono niyam dikhte hain: 11 ending par upar jana, aur 3 ka exception.

### Brute force

Har pahunch sakne wala number level by level try karo jab tak 1 na aaye. Ye numbers n ke saath badhte hain, to 10^18 ke paas bekaar hai, aur dono padosiyon par seedha recursion wahi kaam baar-baar karta hai.

### Optimal

Odd number ka ek padosi do baar aadha ho sakta hai, doosra sirf ek baar. Do baar wala chuno, kyunki wo zyada bits saaf karta hai. Matlab 01 ending par neeche aur 11 ending par upar. Sirf 3 alag hai, kyunki 2 phir 1 chhota raasta hai.

## Code likho

Input padho, `fewestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-platform-counter-to-on-run]]

Time complexity O(t · log n) hai aur extra space O(1) hai.

Aam galti: 3 ka case bhoolna, ya 10^18 ke paas wale number ko 32-bit ya floating type me rakhna.

**Aakhri do bits dekho aur 3 par nazar rakho.**
