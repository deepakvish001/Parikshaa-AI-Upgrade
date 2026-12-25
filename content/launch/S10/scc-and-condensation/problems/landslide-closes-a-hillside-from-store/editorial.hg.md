## Samasya

**Har gaon ke liye un saari pahadiyon ke gaon gino jinse store se us tak har raasta guzarta hai.**

```text
Input   Output
6 7     1 2 2 3 3 0
1 2
1 3
2 4
3 4
4 5
5 4
6 5
```

Gaon 4 tak do alag raaste hain, to sirf uski pahadi {4, 5} aur store ki pahadi ginti hain, 3 gaon.

## Samasya samjho

- Pahadi ek strongly connected component hai.
- Pahadi band karna condensation ka ek point hataana hai, jisme koi loop nahi.
- Jin raaston ki shuruaat aise gaon se hai jahan store se nahi pahunchte, wo kuch nahi badalte.

> **Note:** Ek gaon ko kaatne wali pahadiyan hamesha store se us tak ek hi chain banati hain.

## Hal tak pahuncho

### Example 1: split jo dobara judta hai

Raaste 1 se 2, 2 se 3, 2 se 4, 3 se 5 aur 4 se 5 lo, har gaon akela. 5 me aane wale dono raaste gaon 2 se guzarte hain. To 5 ko 1, 2 aur wo khud kaatte hain, number 3.

**Kyun ye example?** Meeting point na store hai, na koi seedha feeder.

### Brute force

Har pahadi ko baari baari band karo aur store se search karo. 40000 pahadiyon par ye billions of steps hai.

### Optimal

Reachable hisse ko condense karo. Tarjan components neeche se upar band karta hai, to aakhri se pehle ki taraf chalna topological order hai. c tak pahunchne ke liye koi point zaroori tabhi hai jab wo c ke har feeder ki chain par ho. To c ka parent ab tak bane tree me uske feeders ka lowest common ancestor hai. Jump pointers ise logarithmic time me dhoondhte hain, jabki points ek ek karke judte hain. c ka number parent ka number plus c ka size hai.

## Code likho

Input padho, `cutOff` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:landslide-closes-a-hillside-fr-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: ek ek parent upar chadhna, ya unreachable gaon ko feeder maanna.

**Loop rahit graph me dominator tree ka parent predecessors ka LCA hota hai.**
