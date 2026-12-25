## Samasya

**Chuno ki kram me kaunsi calls leni hain taaki travel cost ke baad sabse zyada kamai ho.**

```text
Input   Output
4 2 5   17
3 10
6 8
1 4
8 9
```

Upar ka cost 2 hai, to poles 3, 6 aur 8 lene par 27 milta hai aur 10 lagta hai, yaani 17.

## Samasya samjho

- Accept ki hui calls apna kram rakhti hain.
- Travel sirf do accept ki hui calls ke beech lagta hai.
- Upar aur neeche jane ka daam alag hai.

> **Note:** Call lene se tumhari jagah badalti hai, to achha pay dene wali call bhi ghaate ki ho sakti hai.

## Hal tak pahuncho

### Example 1: do paas wali calls ke beech ek door wali

u = d = 1 me calls (10, 50), (90, 20), (11, 50) lo. Teeno lene par 120 - 80 - 79 = -39. Beech wali chhodne par 100 - 1 = 99.

**Kyun ye example?** Isse dikhta hai ki achhe pay wali call mana karna sahi ho sakta hai.

### Brute force

Har call ke liye har pichhli call ko previous maan kar dekho. 50000 calls me karib 1.25 billion pairs hote hain.

### Optimal

Maano `best[i]` call `i` par khatam hone wali sabse achhi chain ki kamai hai. Pole `y ≤ x` se `best[j] + u·y - u·x` milta hai, aur `y > x` se `best[j] - d·y + d·x`. `j` wala hissa `x` par nahi tika, to use pole numbers par maximum rakhne wale Fenwick tree me daalo. Ek tree se `x` tak ke poles poochho, doosre se, ulte poles ke saath, `x` se upar ke. Dono aur 0 me se sabse bade me pay jodo.

## Code likho

Input padho, `bestEarnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lineman-calls-best-earnings-run]]

Time complexity O(n log X), X is the largest pole number hai aur extra space O(X) hai.

Aam galti: naye sire se shuru karne ka option bhoolna, jisse kharab pichhli call chain me zabardasti aa jati hai.

**Absolute distance ko do directions me todo, aur dono prefix maximum ban jate hain.**
