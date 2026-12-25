## Samasya

**Frames ki ginti itni kam badlo ki har do padosiyon ka sum allowed ho.**

```text
Input     Output
4         11
9 8 3 8
5 6 8
7 9 10
```

Hives 1 aur 2 me 17 frames hain par 7 tak hi allowed hain, to 10 badlaav chahiye. Hives 3 aur 4 me 11 hain par 10 tak allowed hain. Kul 11.

## Samasya samjho

- Har patti ek sum par limit lagati hai, farak par nahi.
- Frames ki ginti kabhi negative nahi hoti.
- Door ki pattiyon ki limits aapas me takra sakti hain; tab jawab `-1` hai.

> **Note:** Frames ki kul ginti khuli hai.

## Hal tak pahuncho

### Example 1: teen hives aur ek deewar

5, 0, 5 lo aur dono sums theek 3 hon. Agar hive 2 me `y` hain, to baaki dono me `3 - y`. Cost `y + 2 · (2 + y)` hai, jo `y` ghatne par ghatta hai. 0 se neeche aur bhi sasta hota, par `y = 0` hi ant hai: cost 4.

**Kyun ye example?** Isme palatna aur deewar dono ek jagah dikhte hain.

### Brute force

Frames ki har ginti par table rakho aur padosiyon ka har pair try karo: 40000 · 10^10 steps.

### Optimal

Maan lo `f(x)` sabse kam cost hai jab aakhri hive me `x` frames hon. Ye convex hai. Agle hive me `y`, `low - x` aur `high - x` ke beech hai, isliye `f` palatta hai aur failta hai. Girne wale hisse ka heap chadhne wale hisse ka heap ban jaata hai, aur `high` aur `-low` ke lazy shifts baaki kaam karte hain. Phir `|y - now|` ko do bend points ki tarah jodo. 0 par `4n` weight ka bend point rakho; uske peeche ke bend points ek baar doosre heap me jaate hain aur kabhi wapas nahi aate.

## Code likho

Input padho, `frameMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bee-hives-flower-strips-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: deewar bhool jaana. Tab -3 frames wala hive plan ko sasta dikhata hai.

**Sum par limit wahi hai jo farak par limit, bas har doosri value ka sign badla hua.**
