## Samasya

**Zyada se zyada k baar deewar me ja kar aur lagataar do deewaron ke bina exit tak sabse kam steps batao.**

```text
Input   Output
1 4 1   3
S#.E
```

Akeli deewar start aur exit ke beech hai, to ek panel se guard seedha nikalta hai: 3 steps.

## Samasya samjho

- `k` har us step ko ginta hai jo deewar me khatam hota hai.
- Do deewar tiles ek ke baad ek kabhi paar nahi hoti.
- `k = 0` par ye floor par saada chalna hai.

> **Note:** Kam panels wali state behtar hai, phir bhi use alag rakhna padta hai.

## Hal tak pahuncho

### Example 1: ek moti aur ek patli deewar

Row `S##.#E` aur `k = 3` lo. `S` se guard pehli deewar me jaata hai, par agli tile bhi deewar hai, to aage nahi ja sakta. Ek row me ghoom nahi sakte, isliye jawab -1 hai.

**Kyun ye example?** Bache hue panels lagataar do deewaron ke aage kaam nahi aate.

### Brute force

Har state ko padosiyon se baar baar sudhaaro jab tak kuch na badle. 20000 steps wale raaste ko karib 20000 rounds chahiye.

### Optimal

State (tile, use hue panels) rakho, zyada se zyada 2 · 10^4 guna 11. BFS chalao. Deewar me move tabhi allowed hai jab abhi ki tile deewar na ho aur used ginti `k` se kam ho, aur wo 1 badhata hai. Queue se pehli baar exit nikalte hi jawab mil jaata hai.

## Code likho

Input padho, `shortestSneak` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:secret-panels-never-two-in-a-r-run]]

Time complexity O(n · m · k) hai aur extra space O(n · m · k) hai.

Aam galti: har tile ka ek hi visited flag rakhna, jisse baad me panels bachaakar aane wala raasta kho jaata hai.

**Budget state ka hissa banta hai, aur extra niyam move par checks bante hain.**
