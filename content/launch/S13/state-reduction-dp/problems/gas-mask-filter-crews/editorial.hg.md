## Samasya

**Tunnel ko stretches me kaato taaki masks aur crew setups ka total kharcha sabse kam ho.**

```text
Input         Output
6 3 5         28
1 2 4 7
1 1 3 4 4 0
```

Metres 1 se 3 ko do filters chahiye, kharcha 17. Metres 4 se 6 ko ek filter, kharcha 11. Total 28 hai.

## Samasya samjho

- Mask poore stretch ke kinds par depend karta hai, ek metre par nahi.
- Stretch ka har metre `price[f]` deta hai, saaf hawa wala bhi.
- `f` badhne par `price` same reh sakta hai, lekin kabhi ghatta nahi.

> **Note:** Kharche ke liye sirf kinds ki ginti matter karti hai, aur uski zyada se zyada `k + 1` values hain.

## Hal tak pahuncho

### Example 1: teen metres

Prices 0, 1, 5, setup 2 aur gas 3, 1, 0 lo. Pehla metre 5 + 2 = 7 ka hai. Do metres ke liye nayi crew 7 + 1 + 2 = 10 deti hai, ek hi crew 12. Teen metres ke liye metre 2 se nayi crew 7 + 2 + 2 = 11 deti hai, aur metre 3 se 10 + 0 + 2 = 12. Jawab 11 hai.

**Kyun ye example?** Sabse achha cut wahan hai jahan kind 1 khatam hota hai, wahan nahi jahan naya kind shuru hota hai.

### Brute force

Har end ke liye har shuruaat try karo. n = 100000 par ye karib 5 billion pairs hain.

### Optimal

Crew ko `f` filters pehenne do jab bhi zyada se zyada `f` kinds aayein. Isse sirf aise plans judte hain jo saste nahi hain. Ek `f` ke liye allowed shuruaatein ek window banati hain jiska left end kabhi peeche nahi jaata: wo `(f + 1)`-ve sabse taaze kind ka aakhri metre hai. Us window me sabse chhota `cost[j] - price[f] * j` chahiye, jo monotonic deque rakhti hai.

## Code likho

Input padho, `cheapestClearing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gas-mask-filter-crews-run]]

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: har `f` ke liye sirf sabse lamba stretch lena. Usse pehle ka kharcha sabse kam hai, lekin stretch khud lamba hai.

**Jab extra saamaan kabhi faayda na de, to "theek f" ko "zyada se zyada f" kar do.**
