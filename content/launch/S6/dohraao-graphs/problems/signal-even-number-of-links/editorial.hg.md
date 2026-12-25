## Samasya

**Har tower ke liye wo sabse tez signal batao jisne even links paar kiye hon.**

```text
Input   Output
3 3     0 13 6
1 2 2
2 3 4
1 3 9
```

Tower 3 tak 1, 2, 3 se 6 me pahunchte hain. Tower 2, tower 1 ke bagal me hai, to use doosra link chahiye: 1, 3, 2 me 13 lagta hai.

## Samasya samjho

- Links time wali two-way edges hain.
- Sirf links ki ginti ki parity matter karti hai, ginti nahi.
- Raasta towers aur links dohra sakta hai.

> **Note:** Best even time, best time se bahut bada ho sakta hai. Isliye har tower par ek label kaafi nahi.

## Hal tak pahuncho

### Example 1: chhoti line par latka ek triangle

Links 1-2, 2-3, 3-4 aur 4-2 lo, sabka time 1. Tower 2 ek link door hai, jo odd hai. 1, 2, 3, 4, 2 me chaar links aur time 4. To tower 2 ko 4 milta hai, jabki tower 3 ko 2.

**Kyun ye example?** Isse dikhta hai ki kahin bhi ek odd cycle ho to odd raasta even ban sakta hai.

### Brute force

Har tower ka even aur odd time rakho aur saare links tab tak lagao jab tak badlaav band na ho. Ulti likhi 30000 towers ki line par ye karib 90 crore steps hain.

### Optimal

Har tower ko even copy aur odd copy me baanto. `u` se `v` ka link `u` ki even copy se `v` ki odd copy par, aur odd se even par jata hai. Saare time positive hain, to tower 1 ki even copy se Dijkstra har jawab deta hai. Queue ki purani entries skip karo.

## Code likho

Input padho, `evenDelays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signal-even-number-of-links-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: har tower ka ek best time rakhna aur baad me uski parity check karna.

**Edges ki ginti par shart, graph ki doosri copy ban jati hai.**
