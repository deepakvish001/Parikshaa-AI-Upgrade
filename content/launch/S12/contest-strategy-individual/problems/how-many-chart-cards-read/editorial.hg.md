## Samasya

**Tay karo kitne cards padhne hain taaki uske baad solve ka result sabse achha ho.**

```text
Input   Output
5 20    3 43 5
1 9
2 8
6 1
1 2
1 3
```

Paanchon cards padhne ke baad hi teen solve fit hote hain.

## Samasya samjho

- Padhna pehle hota hai aur kabhi free nahi.
- Sirf padhe hue cards solve ho sakte hain.
- Penalty minute 0 se ginti hai, to padhne ka time har solve me aata hai.

> **Note:** k badhne par solve ginti upar neeche hoti hai, isliye har k check karna padta hai.

## Hal tak pahuncho

### Example 1: neeche pada sasta card

T = 10 aur cards (1, 8), (1, 2), (1, 2) lo. k = 1 par ek card fit hai, minute 9 par. k = 3 par dono chhote minute 5 aur 7 par khatam, yaani do cards, penalty 12.

**Kyun ye example?** Ek card padhna sasta ho sakta hai aur lambe solve ki jagah le sakta hai.

### Brute force

Har k ke liye padhe cards sort karo aur chhote pehle lo. 50000 cards par ye arab se zyada steps hai.

### Optimal

Fixed k par sabse chhote padhe cards pehle solve karo. Padhe cards ko solve time ke kram wale segment tree me rakho. Node me count, total time aur time 0 se chalane par finishing times ka sum ho. Left aur right jodne par `left.sum · right.count` judta hai. `T − padhne ka time` tak neeche utro, phir penalty me `count · padhne ka time` jodo.

## Code likho

Input padho, `planReading` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:how-many-chart-cards-read-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ginti girte hi ruk jaana, ya penalty me padhne ka time bhoolna.

**Kram par tike sums segment tree me achhe se judte hain.**
