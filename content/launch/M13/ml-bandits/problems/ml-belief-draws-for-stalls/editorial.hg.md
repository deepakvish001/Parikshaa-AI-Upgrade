## Samasya

**Har stall ki belief se ek number draw karke rounds khelo, aur batao kahan khela aur aakhri beliefs kya hain.**

```text
Input                                                                   Output
1                                                                       1 1 1 2
2 4                                                                     0.400000 0.333333
1 1
1 1
1 1
0 1
0 1
1 0
0.65 0.35 0.98 0.07 0.84 0.77 0.63 0.78 0.15 0.41 0.39 0.25 0.45 0.64
```

Stall 1 3 baar khela jaata hai aur 1 jeet, 2 haar par rukta hai, isliye uski belief (2, 3) hai. Round 4 mein stall 2 bada number nikaalta hai aur haarta hai, isliye wo (1, 2) ho jaata hai.

## Samasya samjho

- Stall jo tukda leta hai wo wahan har khel ke baad 1 se badhta hai.
- Har stall har round mein apne numbers kharch karta hai, chahe khela jaaye ya nahi.
- Sirf khele gaye stall ka nateeja pata hai.

> **Note:** Kitne numbers chahiye, ye choices par nahi tika: ek khel ek belief mein theek 1 jodta hai, isliye har round ko pichhle se 1 number zyada chahiye.

## Hal tak pahuncho

### Example 1: do stalls ka ek round

Stall 1 ki belief (2, 2) hai aur wo 0.8, 0.3, 0.6 leta hai: sort karke 0.3, 0.6, 0.8, isliye draw 2nd hai, 0.6. Stall 2 ki belief (1, 2) hai aur wo 0.7, 0.9 leta hai: draw sabse chhota hai, 0.7. Stall 2 khela jaata hai, jabki uska average 1/3 hai aur doosre ka 1/2.

**Kyun ye example?** Isme kam average wala stall lucky draw se round jeetta hai, aur aise hi use ek aur mauka milta hai.

### Brute force

Tukde se sabse chhota number nikaalte raho jab tak a-th na nikle. 400 numbers ke tukde par ye 160,000 steps tak jaata hai.

### Optimal

List mein ek jagah `at` rakho. Har stall ke liye `a + b - 1` length ka tukda kaato, partial sort se jagah `a - 1` sahi karo, aur `at` ko aage badhao. Saare draws ke baad pehla sabse bada lo, phir nateeja sirf usi stall ke `a` ya `b` mein jodo. `a` aur `b` ki copy pehle bana lo.

## Code likho

Input padho, `play_by_belief` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(kT + N) hai, jahan u mein N numbers hain, aur extra space O(N) hai.

Aam galti: Sabse bade average wale stall par khelna. Sunne mein theek lagta hai, par sabse achhe stall par ek shuruaati haar use hamesha ke liye door rakh sakti hai.

**Belief ki chaudai ko tay karne do ki kisi option ko kitni baar mauka mile.**
