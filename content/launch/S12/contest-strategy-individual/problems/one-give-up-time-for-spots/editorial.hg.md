## Samasya

**Ek give-up time chuno jo sabse zyada machhliyaan de, aur jitna jaldi ho sake.**

```text
Input         Output
5 22          3 21 7
50 4 7 3 30
```

C = 7 par beech ki teen machhliyaan milti hain, aakhri minute 21 par.

## Samasya samjho

- Spots ka kram fixed hai.
- Chhoote spot par bhi C minute lagte hain.
- Sirf minute T tak ke catches ginte hain.

> **Note:** C badhne par catches ghat kar phir badh sakte hain.

## Hal tak pahuncho

### Example 1: ek ziddi spot

T = 10 aur needs 9, 3, 3 lo. C = 3 par 3 minute gaye, phir 6 aur 9 par catch: do machhliyaan. C = 9 par 9 par catch aur time khatam: ek machhli.

**Kyun ye example?** Sabr se rukna fayde se zyada mehnga pad sakta hai.

### Brute force

Har C ke liye spots par chalo. 100000 alag values par ye 10 billion steps hai.

### Optimal

Sirf kisi need value ke barabar C matter karta hai, kyunki thoda bada C kuch naya nahi pakadta aur zyada time khota hai. Unhe badhte kram me lo aur har naye pakad me aaye spot ko position se do Fenwick trees me daalo: count aur sum. p spots ke baad time `sum + C · (p − count)` hai, jo p ke saath badhta hai, to ek descent T ke andar aakhri p deta hai. Doosra descent aakhri pakda spot aur uska minute deta hai.

## Code likho

Input padho, `bestGiveUp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-give-up-time-for-spots-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: C par binary search karna. Catches ek hi disha me nahi badalte.

**Cap badhne par har item "capped" se "full" sirf ek baar banta hai.**
