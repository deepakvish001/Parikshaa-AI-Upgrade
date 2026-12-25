## Samasya

**Har waypoint ke liye wo flights gino jo uske ya uske kisi neighbour ke upar se guzarti hain.**

```text
Input   Output
5 3     1 2 3 2 1
1 2
2 3
3 4
4 5
1 2
4 5
3 3
```

Line 1-2-3-4-5 me waypoint 3 teeno flights ke paas hai. Waypoint 1 sirf 1 se 2 wali flight sunta hai.

## Samasya samjho

- Operator ke waypoints ek star banate hain: centre aur uske neighbours.
- Flight ek hi baar gini jaati hai, chahe kitne bhi waypoints se guzre.
- Ek hi waypoint par rehne wali flight bhi ek route hai.

> **Note:** Star ke waypoints ki counts seedha jodne se lambe routes kai baar gin jaate hain.

## Hal tak pahuncho

### Example 1: teen arms wala star

Waypoint 1 ko 2, 3 aur 4 se juda maano, flights 2 se 3 aur 4 se 4. Operator 1 ke liye waypoint counts 1, 1, 1, 1 aur airway counts 1, 1, 0. To 4 - 2 = 2 flights.

**Kyun ye example?** Ek flight star ke teen waypoints cover karti hai aur use ek hi baar ginna hai.

### Brute force

Har route ke waypoints likho aur har star se check karo. Ye lagbhag n guna q guna n kaam hai, 50000 par namumkin.

### Optimal

Route aur star ya to kuch share nahi karte, ya ek juda hua tukda, aur tree ke jude tukde me waypoints airways se ek zyada hote hain. To w ka jawab star ke waypoints ki flights ka sum minus uske airways ka sum hai. Dono counts differences se aati hain: dono ends aur unke lowest common ancestor par mark lagao, phir subtrees upar jodo. Aakhir me har airway apne dono ends me jodta hai.

## Code likho

Input padho, `heardFlights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:waypoint-operators-flights-hea-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: waypoints aur airways ke liye same difference marks lagana. Meeting waypoint route ka hissa hai, par uske upar wala koi airway nahi.

**Tree me jude tukde ke vertices edges se ek zyada hote hain, to edges ghatane se double counting hat jaati hai.**
