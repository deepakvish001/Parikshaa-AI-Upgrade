## Samasya

**Har crew ke liye un stations ko gino jinme se ek ke band hone par uski k me se kam se kam r teams phans jaati hain.**

```text
Input       Output
7 8         1
1 2         3
1 3
2 4
3 4
4 5
4 6
5 7
6 7
2
3 2 2 5 6
2 1 3 7
```

Stations 5, 6 aur 7 sab station 4 par tike hain. Pehli crew ko do phansi teams chahiye, aur wo sirf station 4 se milti hain. Doosri crew ke liye stations 3, 4 aur 7 kaafi hain, to jawab 1 aur 3 hain.

## Samasya samjho

- `x` band karne se wo team bhi phansti hai jise `x` par jaana hai.
- Team tabhi phansti hai jab uske saare routes `x` se guzarte hon.
- Depot kabhi band nahi hota aur kabhi gina nahi jaata.

> **Note:** Station 7 ke do routes hain, 5 se aur 6 se, to in dono me se koi akela uski team ko nahi phansa sakta.

## Hal tak pahuncho

### Example 1: chaar stations ki ek line

Line 1, 2, 3, 4 lo, teams 2, 3 aur 4 par aur r = 2. Windows (2, 3) aur (3, 4) ki depths 1 aur 2 hain. Badi window (2, 4) ki depth 1 hai. To 1 + 2 - 1 = 2: stations 2 aur 3.

**Kyun ye example?** Station 2 dono windows ke upar hai aur use ek hi baar ginna hai.

### Brute force

Har station band karo aur phir se search karo. 40000 stations aur 55000 tracks par ye billions steps hain.

### Optimal

Stations ko tracks ke kram me lo. Har ek ko uske feeders ke lowest common ancestor ke neeche lagao. Crew ko is tree ke walk order me sort karo. Station ke neeche r teams tab hain jab r padosiyon ki koi window uske neeche ho. In windows ke common ancestors ki depths jodo aur r + 1 wali windows ki ghatao, kyunki ek station ki windows uske padosi window pairs se ek zyada hoti hain.

## Code likho

Input padho, `riskyStations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-closed-station-many-lost-t-run]]

Time complexity O((n + m + K) log n), K is the sum of k hai aur extra space O(n + m + K) hai.

Aam galti: sirf windows jodna, jisse ek station kai baar gina jaata hai.

**Walk order me subtree ek row hai, to rows ko windows minus overlaps se gino.**
