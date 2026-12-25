## Samasya

**Har gaon ke liye upar (ya usi gaon) ki wo ghantiyan gino jinki aawaaz wahan pahunchti hai.**

```text
Input         Output
5             1 1 2 1 2
1 2 3 2
4 3 5 3
7 -1 5 -1 0
```

Top se doori 0, 4, 7, 12 aur 7 hai. 1 ki ghanti doori 7 par khatam hoti hai, 3 ki 12 par aur 5 ki 7 par. To gaon 2 ek ghanti sunta hai, gaon 3 do (1 aur 3 ki), gaon 4 sirf 3 ki, aur gaon 5 do.

## Samasya samjho

- Aawaaz sirf neeche jaati hai, to sirf gaon 1 se raaste wali ghantiyan matter karti hain.
- `reach[v] = -1` matlab ghanti nahi hai.
- Doori reach ke barabar ho to ginti me aati hai.

> **Note:** Distances 3·10^12 tak jud sakti hain, isliye 64 bit chahiye.

## Hal tak pahuncho

### Example 1: ek gaon ke neeche do branch

Gaon 1 me reach 3 wali ghanti hai aur children 2 (2 metre) aur 3 (5 metre). Gaon 2 ka child 4 (2 metre) hai aur wahan reach 2 wali ghanti. Gaon 4 top se 4 metre par hai: 1 ki ghanti 3 par khatam, 2 ki 4 par, to ek sunai deti hai. 5 metre wale gaon 3 me koi nahi.

**Kyun ye example?** 2 ki ghanti gaon 3 me nahi ginni chahiye, wo doosri branch par hai.

### Brute force

Har gaon se top tak upar chalo aur har ghanti check karo. 30000 gaon ki ek lambi ghaati par ye 450 million steps hain.

### Optimal

dist ko top se doori maano. Ancestor v ki ghanti u me tabhi sunai deti hai jab dist[v] + reach[v], dist[u] se kam na ho. Isliye depth first chalo, current raaste ki ghantiyon ke end distance sorted distances par Fenwick tree me rakho, aur dist[u] ya bade wale gino. Gaon se nikalte waqt ghanti hatao.

## Code likho

Input padho, `bellsHeard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-bells-heard-down-the-va-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: wapas aate waqt ghanti hatana bhool jaana, jisse side branch bhi use sunne lagti hai.

**Depth first walk ke paas hamesha sirf current root path hota hai, to usi path ka data rakho.**
