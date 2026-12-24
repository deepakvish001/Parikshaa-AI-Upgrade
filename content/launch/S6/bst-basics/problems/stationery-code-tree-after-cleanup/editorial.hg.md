## Samasya

**lo se hi tak ke codes rakhne ke baad ginti, top aur levels batao.**

```text
Input    Output
6        4 50 3
50 2 3
30 4 5
80 6 0
20 0 0
40 0 0
70 0 0
25 75
```

50, 30, 40 aur 70 rakhe jaate hain. 50 ke upar koi rakha code nahi, aur chain 50, 30, 40 me teen levels hain.

## Samasya samjho

- Range ke dono sire rakhe jaate hain.
- Hataye codes level nahi ginte.
- Khaali result `0 -1 0` hai.

> **Note:** Rakhe codes ka upar-neeche ka rishta bana rehta hai, isliye kuch hilaye bina levels gin sakte ho.

## Hal tak pahuncho

### Example 1: chain me gap

Chain 10, 90, 20 aur range 15 se 95. 10 hatta hai. 90 ke upar rakha code nahi, to wahi top. 20 ke upar ek hai, to level 2. Jawab 2 90 2.

**Kyun ye example?** Naye tree ka top purana top nahi hai.

### Brute force

Rakhe codes ko ek-ek karke khaali tree me daalo. Lambi line par karib 450 million steps.

### Optimal

Stack se saare nodes par jao aur upar ke rakhe codes ki ginti saath le jao. Node range me ho to use gino; wo ginti 0 ho to wahi top; uska level ginti plus 1.

## Code likho

Input padho, `cleanUp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stationery-code-tree-after-cle-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: purana depth neeche bhejna, jisse hataye codes bhi level ban jaate hain.

**Hataya node apni ginti bina badle neeche deta hai.**
