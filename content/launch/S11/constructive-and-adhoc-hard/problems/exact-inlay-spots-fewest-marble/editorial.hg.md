## Samasya

**Theek k poore marble a by b blocks banao, marble tiles kam se kam lagakar.**

```text
Input       Output
1           #####.
5 6 2 3 5   #####.
            ####..
            ......
            ......
```

Height 3 par jagahon ka ek column 2 rakhta hai, aur 5 = 2·2 + 1. To 4 poore columns aur 2 tiles, kul 14. Koi block isse sasta nahi.

## Samasya samjho

- Jagah marble ka `a × b` block hai, aur jagahein overlap ho sakti hain.
- Zyada se zyada `(n−a+1)·(m−b+1)` jagahein aati hain, poore marble floor par.
- `k = 0` par jawab me koi marble nahi.

> **Note:** Inlay ghoom nahi sakta, to uski height aur width ke role alag hain.

## Hal tak pahuncho

### Example 1: ek unchi inlay

6 by 6 floor, 3 by 1 inlay aur k = 7 lo. Height 4: har column me 2 jagah, 7 = 3·2 + 1, to 3 poore columns (12 tiles) aur 1 + 2 = 3 ki line, 15 tiles. Height 6: har column me 4 jagah, 7 = 1·4 + 3, to 1 poora column (6 tiles) aur 3 + 2 = 5 ki line, 11 tiles. Height 5: 7 = 2·3 + 1, to 10 + 3 = 13 tiles. Poori height jeetti hai.

**Kyun ye example?** Har adhoora column a−1 tiles barbaad karta hai, to unchi inlay ke liye height ka chunav bahut matter karta hai.

### Brute force

Marble jagahon ka har set try karo. Ye 2^(n·m) floors hain.

### Optimal

Sabse achhe floor me marble seedhi sides wala ek block hai aur zyada se zyada ek extra adhoora column. Block ki height H fix karo. Pehle b−1 ke baad har naya poora column H−a+1 jagah jodta hai, to k = q·(H−a+1) + r likho. Iske liye q+b−1 poore columns chahiye, aur r > 0 ho to r+a−1 tiles ka ek aur column, jo H se chhota hota hai. Dekho ki width m me aati hai, aur saari H ke tiles compare karo. k ≤ (n−a+1)(m−b+1) ho to poori height hamesha fit hoti hai.

## Code likho

Input padho, `layMarble` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exact-inlay-spots-fewest-marbl-run]]

Time complexity O(n·m) hai aur extra space O(n·m) hai.

Aam galti: maan lena ki block jitna square ho utna achha, ya extra column ko sirf r tiles ginna.

**Shape ki ek side fix karo, doosri side ek division se mil jaati hai.**
