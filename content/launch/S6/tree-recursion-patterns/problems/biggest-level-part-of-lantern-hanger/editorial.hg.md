## Samasya

**Sabse bade subtree ka size batao jisme har lantern ki dono sides ka drop lagbhag barabar ho.**

```text
Input               Output
8                   4
1 2 3 4 5 -1 -1 7
```

Lantern 2 ke drop 2 aur 1 hain aur uske neeche har lantern theek hai, to uska 4 lanterns ka part seedha hai. Top lantern ke drop 3 aur 1 hain, to poora hanger seedha nahi.

## Samasya samjho

- Part me uski pehli lantern ke neeche ka sab kuch aata hai.
- Seedha hona andar har lantern par chahiye, sirf pehli par nahi.
- Jawab lanterns ki ginti hai.

> **Note:** Pehli lantern par barabar drop se part seedha nahi ho jaata.

## Hal tak pahuncho

### Example 1: barabar drop, andar tedha

`1 2 3 4 -1 -1 5 6 -1 -1 7` lo. Top lantern ki dono sides ka drop 3 hai, to top theek lagta hai. Par lantern 2 ke drop 2 aur 0 hain, aur doosri taraf lantern 3 ke bhi. To dono seedhe nahi, aur top bhi nahi. Sabse bade seedhe parts me 2 lanterns hain.

**Kyun ye example?** Ye us solution ko pakadta hai jo part ki sirf pehli lantern dekhta hai.

### Brute force

Har lantern lo, uske neeche sab naapo aur jaancho, aur lanterns gino. Lambi line par ye O(n^2) ya usse bhi bura hai.

### Optimal

Neeche se upar kaam karo. Har call do numbers lautati hai: apne part ka drop, ya part seedha na ho to -1, aur usme lanterns ki ginti. Part seedha tab hai jab dono sides -1 na hon aur unke drop ka farak zyada se zyada 1 ho. Tabhi uska size best se milao. Size asidhe parts ke bhi jude jaate hain. Har lantern ek baar, O(n).

## Code likho

Input padho, `largestLevelPart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:biggest-level-part-of-lantern-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: lantern par sirf do drop jaanchna aur bhool jaana ki neeche ke part pass hue ya nahi.

**Failure ko upar bhejo, taaki wo dobara na jaancha jaaye.**
