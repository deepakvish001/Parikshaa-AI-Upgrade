## Samasya

**n seedhe cuts ke baad gol top ke tukde gino.**

```text
Input      Output
4 5        9
0 -1 0 1
-1 0 1 0
0 0 1 1
2 0 2 1
```

Lines x = 0, y = 0 aur x = y teeno centre se jaati hain aur 6 tukde banati hain. Line x = 2 un me se do ko andar kaatti hai, to 3 aur jodti hai, total 9.

## Samasya samjho

- Cut poori line hota hai, sirf do points ke beech ka segment nahi.
- Jo line sirf kinare ko chhooti hai wo kuch nahi jodti.
- Do baar di gayi same line ek hi baar gini jaati hai.

> **Note:** Jis point par teen lines milti hain, wahan teen alag crossings se kam tukde bante hain.

## Hal tak pahuncho

### Example 1: ek point se jaane wali teen lines

Bada circle lo aur lines x = 0, y = 0 aur x = y. Pehli line 2 tukde banati hai. Doosri usse ek point par milti hai, to 2 jodti hai, total 4. Teesri dono se usi point par milti hai. Wo ek hi point hai, to 2 judte hain: total 6, 7 nahi.

**Kyun ye example?** Isse dikhta hai ki points ginne hain, lines ke pairs nahi.

### Brute force

Circle ke andar ka har crossing point us se jaane wali lines ke set ke saath exact fractions me rakho. k lines wala point k - 1 jodta hai. Ye sahi hai, par das lakh fraction points banana slow hai.

### Optimal

Lines ek-ek karke jodo. Circle ke andar purane meeting points nayi line ko 1 + p hisson me baant dete hain, jahan p alag points ki ginti hai. Har hissa ek purane tukde ko todta hai, to jawab 1 + p badhta hai. Ek line ke points compare karne ke liye sirf x kaafi hai (vertical line ho to y). Crossing ek chhote denominator wala fraction hai, isliye do alag points kabhi same double nahi bante, aur barabar points same double dete hain. Andar hone ka test sirf integers se hota hai: `px² + py² < R² · det²`.

## Code likho

Input padho, `countPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pieces-after-saw-cuts-round-to-run]]

Time complexity O(n^2 log n) hai aur extra space O(n) hai.

Aam galti: har crossing pair ginna, repeat lines rakhna, ya kinare wale points ko ginna.

**Har naya cut ek tukda apne liye aur ek har nayi crossing jagah ke liye jodta hai.**
