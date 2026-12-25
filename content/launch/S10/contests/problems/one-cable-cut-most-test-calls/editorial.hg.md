## Samasya

**Wo cable batao jiske katne se sabse zyada daily calls toot jaati hain.**

```text
Input   Output
6 6 3   4 2
1 2
2 3
3 1
3 4
4 5
4 6
1 5
2 6
5 6
```

Sirf cables 4, 5 aur 6 bridges hain, aur har ek 2 calls khoti hai, to sabse chhota 4 print hota hai.

## Samasya samjho

- Ring wali cable kabhi problem nahi.
- Same towers ke beech do cables bhi ring hain.
- Khoi call ka theek ek sira cut ke har taraf hota hai.

> **Note:** Search tree "cut ki ek taraf" ko "ek subtree" bana deta hai.

## Hal tak pahuncho

### Example 1: ring wali line

Ring 1-2-3 aur poonch 3-4. Calls 1-4, 2-4 aur 1-2. Sirf poonch bridge hai. Tower 4 ko 2 milta hai, to poonch 2 calls khoti hai.

**Kyun ye example?** Ring ke andar wali call kisi bridge par nahi gini jaati.

### Brute force

Har cable kaato, network search karo aur saari calls check karo. Ye kareeb 40000 guna 90000 steps hain.

### Optimal

Tower 1 se depth-first search chalao, entry time aur low rakhte hue. v se parent wali cable bridge hai jab v ka low parent ke entry time se bada ho. Har call ke dono siron par 1 jodo aur lowest common ancestor par 2 ghatao. Pattiyon se upar jodne par v par wo calls milti hain jinka theek ek sira v ke subtree me hai. Sabse badi value wala bridge lo, barabari me chhota number.

## Code likho

Input padho, `weakestCable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-cable-cut-most-test-calls-run]]

Time complexity O((n + m + k) log n) hai aur extra space O(n + m + k) hai.

Aam galti: istemal ki hui cable ki jagah parent tower skip karna, jisse double cable bridge ban jaati hai.

**Bridge aur path counting: ek search aur upar ki taraf ek pass.**
