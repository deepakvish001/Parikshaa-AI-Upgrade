## Samasya

**League table ko apne rule se ordered kaise rakhein jab results use badalte rahen?**

```text
Input           Output
2 6             hawks lions
lions 4 10      kites
hawks 4 25      bulls
1 kites 2 -30   bulls kites
1 bulls 2 -30   kites
2 5             kites
3               bulls
1 kites 0 40
3
```

Registration list mein rate ki wajah se hawks lions se upar hain. Table mein bulls aur kites barabar hain, to naam faisla karta hai. Kites ka rate 40 badhne ke baad wo bulls se aage nikal jaate hain.

## Samasya samjho

- Comparator true tabhi deta hai jab pehli team upar ho.
- Naam unique hain, isliye aakhri comparison do teams ko hamesha alag karta hai.

> **Note:** registration list aur table do alag sets hain jo ek hi rule use karte hain.

## Hal tak pahuncho

### Example 1: aage nikalna

Team `ant` jeetti hai: 2 points, rate 3. Team `bee` jeetti hai: 2 points, rate 9, to `bee` aage hai. Ab `ant` ka draw 0 points aur rate 10 deta hai. Purana `ant` erase karo, use 2 points aur rate 13 banao, insert karo: `ant` aage.

**Kyun ye example?** ye dikhata hai ki badalne se pehle element ko set se bahar aana padta hai.

### Brute force

Teams ki list rakho aur har sawal ke baad use dobara sort karo. `20000` teams aur utne hi steps par ye billions comparisons hain.

### Optimal

`operator()` likho jo points (bada pehle), phir rate (bada pehle), phir naam (chhota pehle) compare kare. Tab set do teams ko ek tabhi maanta hai jab teeno same hon. Naam se `Team` ka `map` current values yaad rakhta hai. Match par set se purani value erase karo, map wali copy update karo aur dobara insert karo, har ek `O(log n)` mein. `begin()` leader hai aur `rbegin()` aakhri team.

## Code likho

Ek `TableOrder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: points aur rate barabar hone par `false` lautana, jisse set chupchaap ek team gira deta hai, ya erase se pehle values badalna, jisse purani row nahi milti.

**Set tumhare comparator par poora bharosa karta hai, isliye wo sab compare karo jo do items ko alag karta hai.**
