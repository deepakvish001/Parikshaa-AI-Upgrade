## Samasya

**map, filter aur take aise kaise likhein ki token tabhi nikle jab value chahiye?**

```text
Input         Output
6             20 2
1 2 3 4 5 6   40 4
3             pulled 4
keep 2 0
times 10
take 2
10
```

Token 1 gir jaata hai, token 2 20 banta hai. Token 3 girta hai, token 4 40 banta hai. Take station ke paas ab do values ho gayi aur wo band ho jaata hai, isliye sirf chaar tokens nikle.

## Samasya samjho

- Har value ke baad wala number batata hai ki uske liye kitne tokens nikalne pade.
- Jo station value girata hai wo bas agli maang leta hai.

> **Note:** `take` apni `k` values de chuke to uske pehle wale se dobara kuch nahi maanga jaata.

## Hal tak pahuncho

### Example 1: stations ka order

Tokens 3, 4, 5 lo, pehle `take 2` phir `keep 2 0`. Take 3 aage deta hai jo filter gira deta hai, phir 4 jo pass hota hai. Filter aur maangta hai, par take do values de chuka hai aur khatam ho jaata hai. Token 5 kabhi nahi nikalta. Stations ulte hote to filter do even numbers milne tak maangta rehta.

**Kyun ye example?** `take` ki jagah badalne se jawab badalta hai.

### Brute force

Har station par array banao aur `map`, `filter`, `slice` lagao. Values sahi aati hain, par har token box se nikal jaata hai, isliye har ginti galat hai, aur endless source to kabhi khatam hi nahi hota.

### Optimal

Har function ek generator hai jisme source par ek `for...of` hai. `lazyMap` `f(x)` yield karta hai, `lazyFilter` test pass hone par `x`. `lazyTake` `k = 0` par turant return karta hai; warna yield karta hai, ginta hai, aur ginti `k` hote hi return karta hai, loop ke source se dobara maangne se pehle.

## Code likho

Input padho, `lazyTake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per pulled token hai aur extra space O(m) hai.

Aam galti: loop body ke upar `if (given >= k) return` likhna. Tab tak loop ek value zyada nikal chuka hota hai.

**Lazy step ek value tabhi leta hai jab usse ek value chahiye ho.**
