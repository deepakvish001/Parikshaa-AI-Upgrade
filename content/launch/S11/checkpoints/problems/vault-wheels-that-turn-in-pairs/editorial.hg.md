## Samasya

**Saare pahiyon ko 0 par laane ke sabse kam presses batao, ya batao ki possible nahi.**

```text
Input   Output
3 10    5
7 8 5
```

Pahiyon ko 3, 2 aur 5 steps chahiye. Buttons 0, 2 aur 3 baar dabane se theek yahi milta hai, 5 presses.

## Samasya samjho

- Sirf ye matter karta hai ki har button kitni baar daba.
- m baar dabaya button kuchh nahi karta, to har ginti 0 se m - 1 tak hai.
- Har pahiye ko uske bagal ke do buttons ghumate hain.

> **Note:** m billion tak hai, to saari pehli gintiyan try karna namumkin hai.

## Hal tak pahuncho

### Example 1: chaar pahiyon ka ring

m = 10 aur needs 4, 6, 9, 7 lo. x1 = t par baaki 6 - t, 3 + t aur 4 - t hain, sab mod 10. Pahiya 1 se (4 - t) + t = 4 milta hai, jo sahi hai. t = 0 par total 0 + 6 + 3 + 4 = 13 hai aur t = 4 par 4 + 2 + 7 + 0 = 13, par t = 7 par 7 + 9 + 0 + 7 = 23.

**Kyun ye example?** Isse dikhta hai ki total flat rehta hai aur sirf wahan kudta hai jahan ginti wrap hoti hai.

### Brute force

Pahiyon ki saari readings search karo. Ye m ki power n hain.

### Optimal

Button 1 ko t baar dabao. Har agla button ek pahiye se milta hai, base plus ya minus t. Pehla pahiya ring band karta hai. Odd n me wo kehta hai 2t ≡ k: m odd ho to ek solution, m even ho to zero ya do. Even n me t cancel ho jaata hai: ya to fail, ya har t chalta hai. Tab plus aur minus terms barabar hain, to total sirf wrap points par m se badalta hai. Jahan plus term wrap hota hai wahan ghatta hai. Dono halves sort karo aur un points ko sweep karo.

## Code likho

Input padho, `fewestPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:vault-wheels-that-turn-in-pair-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: m ko dekhe bina 2 se divide kar dena.

**Ek unknown poora ring chalata hai; n ki parity batati hai ki wo free hai ya nahi.**
