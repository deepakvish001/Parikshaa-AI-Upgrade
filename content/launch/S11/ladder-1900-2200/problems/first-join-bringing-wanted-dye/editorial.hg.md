## Samasya

**Har loom aur colour ke jode ke liye pehla agreement batao jiske baad loom ke group ke paas wo colour ho.**

```text
Input       Output
5 4 5       3
1 2 1 3 2   0
1 2         -1
3 4         3
2 4         1
1 3
1 3
3 1
5 1
4 2
1 2
```

Looms 1, 2 aur 3, 4 jode banate hain, aur agreement 3 dono jodon ko jodta hai. To loom 1 ko colour 3 agreement 3 par dikhta hai, aur loom 5 akela rehta hai.

## Samasya samjho

- Agreement ka number har agreement ginta hai, bekaar wala bhi.
- `0` matlab colour loom ki apni pot me hai.
- Sawaal kuch nahi badalte; har ek shuru se dekhta hai.

> **Note:** Saare agreements sawaalon se pehle pata hain, to unka order ek baar taiyaar kar sakte hain.

## Hal tak pahuncho

### Example 1: seams wali line

Agreements 2-3, phir 1-2, phir 3-4 ek line banate hain, jaise 1, 2, 3, 4 seams 2, 1, 3 ke saath. Loom 2 aur 4 ke beech seams 1 aur 3 hain, to wo agreement 3 par milte hain. Loom 2 aur 3 agreement 1 par.

**Kyun ye example?** Do looms ke beech ka sabse bada seam hi wo pal hai jab dono sire ek tukde me aate hain.

### Brute force

Har sawaal ke liye saare agreements dobara chalao. Limits par ye lagbhag 10^13 steps hai.

### Optimal

Har group ko looms ki linked list rakho. Agreement `t` do groups jode to ek list ko doosri ke peechhe lagao aur seam par `t` likho. Final line me do looms `t` agreements ke baad ek group me tabhi hain jab beech ka har seam `t` tak ho. To unka milne ka time beech ka sabse bada seam hai, aur alag final groups ke beech bahut bada seam rakho. Lambe hisse ka max sirf bada ho sakta hai, isliye colour `c` ke liye `u` ke left aur right ke sabse paas wale loom hi kaafi hain. Binary search se dhoondo aur sparse table se maximum padho.

## Code likho

Input padho, `firstJoin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-join-bringing-wanted-dye-run]]

Time complexity O((n + m) log n + q log n) hai aur extra space O(n log n) hai.

Aam galti: Sirf ek taraf dekhna, ya line me doori se taraf chunna, maximum se nahi.

**Merges ko line par rakho, aur "kab milenge" range maximum ban jaata hai.**
