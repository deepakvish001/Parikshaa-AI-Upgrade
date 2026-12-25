## Samasya

**Har junction ke liye 0, 1 ya 2 teams chuno, total payment sabse chhota ho.**

```text
Input   Output
5 5 2   19
2 6
9 9
5 9
1 5
5 10
1 2 3
2 3 3
3 1 8
3 4 8
4 5 7
5 1 6
1 4 5
```

Har jagah ek team 22 ki hai aur koi fine nahi. Junction 2 khaali chhodne se 9 bachte hain aur 6 ka fine lagta hai, to 19.

## Samasya samjho

- Busy road 2 se neeche har kam team ka paisa leta hai.
- Leader rule tabhi paisa leta hai jab `v` ke paas `u` se zyada teams hon.
- Doosri team kabhi pehli se sasti nahi hoti.

> **Note:** Busy roads odd cycle bana sakte hain, isliye har doosra junction flip nahi kar sakte.

## Hal tak pahuncho

### Example 1: ek triangle

Teen junctions lo, `a = 5`, `b = 20`, aur `p = 9` ke teen busy roads. Koi team nahi to 6 · 9 = 54. Ek junction par do teams 25 ki hain, aur door wala road phir bhi 18 leta hai. Har jagah ek team 15 ki hai aur koi fine nahi, to 15 best hai.

**Kyun ye example?** Yahan flip fail hota hai, par beech ki value 1 har road ke liye ek saath achhi hai.

### Brute force

Saare plans 3^300 hain, bahut zyada.

### Optimal

Junction ki teams ko `x + y` likho, do haan/na jawab, aur `y` ki side ulti kar do. Team ka kharch `a·x + a·y` hai, aur dono haan hon to `b - a` aur. Road `p` leta hai agar `x_u` aur `y_v` dono na hon, aur `p` agar `y_u` aur `x_v` dono na hon. Har aisi jodi me ek node ulta hai, to wo normal edge hai. Rule `x` ko `x` se aur `y` ko `y` se milata hai. Asli plan 1 team ko x = haan, y = na likhta hai aur theek apni keemat deta hai. Ulta bhi: kisi bhi jawab ke liye plan `x + y` cut se mehnga nahi hota. Isliye cut hi jawab hai.

## Code likho

Input padho, `cheapestDuty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:police-teams-at-both-ends-of-a-run]]

Time complexity O(V^2 · E) worst case for Dinic with V = 2n + 2 nodes and E = 3n + 2m + 2r edges, far less in practice hai aur extra space O(n + m + r) hai.

Aam galti: sirf ek copy lena, ya road ke do edges me se sirf ek lagana.

**Graph do hisson me na bante to use double karo: dono copies ka jod hi jawab hai.**
