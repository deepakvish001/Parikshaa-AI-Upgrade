## Samasya

**Lagataar officers ka sabse chhota block nikaalo jo saare posts sambhal le, aur sabse pehla aisa start.**

```text
Input       Output
5 2         2 3
9 1 4 7 2
3 6
```

Posts ko 3 aur 6 chahiye. Officers 3 aur 4 ki fitness 4 aur 7 hai, to 4 wala 3 wali post leta hai aur 7 wala doosri.

## Samasya samjho

- `s` roster apne fixed order me hai; order badal nahi sakte.
- Block ke andar extra officers chal jaate hain.
- Positions 1 se gini jaati hain.

> **Note:** Officers jodne se kabhi nuksaan nahi, isliye har end ke liye sabse chhota block sirf aage badhta hai.

## Hal tak pahuncho

### Example 1: beech wali post

Posts ko `2, 5, 8` chahiye aur officers `9, 2, 2, 6` hain. Pehle teen me 5 ya zyada wala sirf ek hai, jabki do posts ko chahiye. Chaaron ka block kaam karta hai.

**Kyun ye example?** Sabse aasaan aur sabse mushkil post theek lagti hain, phir bhi beech ka level fail hota hai.

### Brute force

Har start se block badhao aur har baar officers assign karke dekho. 50000 officers par ye arabon blocks hain.

### Optimal

Posts sort karo. Block tabhi kaam karta hai jab is order me har post `j` ke liye fitness `need[j]` ya zyada wale officers kam se kam `m - j` hon. Har `j` ke liye `able - (m - j)` rakho. Fitness `x` wala officer `need <= x` wali saari posts me 1 jodta hai, jo ek prefix hai. Segment tree prefix me jodta hai aur poora minimum deta hai. Two pointers chalao: daayein jodo, aur jab tak minimum negative nahi, block record karke baayein se hatao.

## Code likho

Input padho, `shortestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-roster-run-that-mans-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: sirf ye check karna ki total officers kaafi hain aur ek strong hai.

**Sorted requirements par Hall condition ek prefix add aur ek minimum hai.**
