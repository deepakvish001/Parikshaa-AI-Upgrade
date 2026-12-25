## Samasya

**Sabse sasti trips ki list print karo jisse har club ko uske sets mil jaayein.**

```text
Input       Output
5           2
3 0 1 0 2   1 4 3
0 2 1 3 0   5 2 2
1 2 5
2 3 4
3 4 4
4 1 7
2 5 1
```

Road 5-2 par 2 sets jaane hi hain, 1 rupaye me. Ring par club 1 ke paas 3 extra hain aur club 4 ko 3 chahiye. Road 1-4 ka kharcha 7 hai aur doosri taraf ka 13, isliye total 8 hai.

## Samasya samjho

- Trip ka kharcha sets ki ginti par nahi tikta, isliye ek road zyada se zyada ek baar use honi chahiye.
- Club wahi bhej sakta hai jo us waqt uske paas hai, isliye kram zaroori hai.

> **Note:** Road par sirf net flow maayne rakhta hai. Wo 0 nahi hai to wahan kam se kam ek trip chahiye.

## Hal tak pahuncho

### Example 1: do barabar flows wali ring

Ring me chaar clubs ke extras 1, 0, -1, 0 hain, aur roads ka kharcha 2, 2, 3, 5 hai. Aakhri road par kuch nahi maan kar shuru karo. Flows 1, 1, 0, 0 hain. Flow 1 ki fees 4 hain aur flow 0 ki 8. Hum 0 ko khaali rakhte hain aur 4 dete hain.

**Kyun ye example?** Isse dikhta hai ki hum barabar flows ki fees ka jod milaate hain, akeli roads nahi.

### Brute force

Sets baantne ke har tareeke par Dijkstra paanch clubs tak chalta hai, par tareeke exponential badhte hain.

### Optimal

Leaves chheelo: har leaf ka extra uski ek hi road se jaata hai. Ring par aakhri road ko 0 maano aur running sums lo. Har solution un sab ko ek number `s` se ghatata hai, aur flow `s` wali roads free ho jaati hain. Wo `s` lo jiski fees ka jod sabse bada hai. Ab koi ring road khaali hai, to arrows me cycle nahi. Topological order me bhejo: tab club ke paas `a` aur saare aaye hue sets hote hain, jo `b` aur uske bheje sets ke barabar hai.

## Code likho

Input padho, `cheapestTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chess-sets-one-ring-cheapest-t-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sahi trips galat kram me print karna, jisse club wo sets bhejta hai jo use mile hi nahi.

**Ek cycle ek azaad number deti hai; use wahan lagao jahan sabse zyada bachat ho.**
