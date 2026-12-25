## Samasya

**Venue 1 se venue n tak sabse kam total time wale routes gino, 1000000007 se modulo.**

```text
Input   Output
4 4     2
1 2 2
1 3 1
2 4 2
3 4 3
```

Venue 4 tak venue 2 se 2 + 2 seconds me aur venue 3 se 1 + 3 seconds me pahunchte hain. Dono 4 bante hain, isliye do sabse tez routes hain.

## Samasya samjho

- Roads dono taraf chalti hain.
- Do routes alag hain jab unke venues ka kram alag ho.
- Time lagbhag 20000 billion seconds tak jaata hai, jiske liye 32 bits se zyada chahiye.

> **Note:** Modulo sirf ginti par lagta hai, time par kabhi nahi.

## Hal tak pahuncho

### Example 1: ek fork aur uske baad ek akeli road

Roads 1 se 2 aur 1 se 3 ki 5 seconds, 2 se 4 aur 3 se 4 ki 5 seconds, aur 4 se 5 ki 2 seconds lo. Venue 2 aur 3 ko time 5 aur count 1 milta hai. Venue 4 ko time 10, pehle count 1, phir tie se 1 judta hai aur 2 ho jaata hai. Venue 5 ko time 12 milta hai aur count 2 copy hota hai.

**Kyun ye example?** Tie venue 4 par hai, aakhri venue par nahi. Isse dikhta hai ki counts ko aage le jaana padta hai.

### Brute force

Har wo route chalo jisme koi venue dobara na aaye aur totals milao. Routes ki ginti exponential badhti hai, isliye kuch darjan venues ke baad ye fail hota hai.

### Optimal

Dijkstra venues ko badhte time ke kram me uthata hai. Jab koi venue queue se nikalta hai, tab usse tez har padosi ho chuka hota hai, isliye uski ginti poori hai. Har road ke liye strictly chhota total time aur count dono badal deta hai. Barabar total count ko jodta hai, 1000000007 se modulo. Purani queue entries skip karo. JavaScript me do counts ka jod lagbhag 2 billion hai, to har jod ke baad modulo lene se wo exact rehta hai.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cheapest-shuttle-route-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: tie par venue ko dobara push karna, jisse uski ginti do baar aage jaati hai.

**Sabse chhoti doori tay karti hai kaunse routes ginne hain; doosra array yaad rakhta hai kitne.**
