## Samasya

**Har section ke liye sabse bada h batao jisme kam se kam h saalon ke kam se kam h coins hon.**

```text
Input             Output
8 4               2
5 5 7 5 7 7 2 2   1
1 8               2
1 3               1
2 6
7 8
```

Trays 1 se 8 me saal 5 ke teen, saal 7 ke teen aur saal 2 ke do coins hain. h = 2 ke liye teeno saal chalte hain. h = 3 ke liye sirf do saal, to score 2 hai.

## Samasya samjho

- Sirf trays `l` se `r` ke andar ke coins gine jaate hain.
- Kisi saal ke h se bahut zyada coins hon, tab bhi wo ek hi saal gina jaata hai.
- Section me kam se kam ek coin hai, to score kam se kam 1 hai.

> **Note:** Score kabhi √n se aage nahi ja sakta, kyunki h saalon ke h coins ke liye h · h coins chahiye.

## Hal tak pahuncho

### Example 1: ek section jisme se ek coin nikalta hai

Saal 1 1 1 2 2 2 3 3 3 ke coins lo. Har saal ke 3 coins hain, to h = 3. Aakhri tray hatao: saal 3 ke 2 coins bache. Ab sirf do saalon ke 3 coins hain, to h = 2.

**Kyun ye example?** Ek coin ke jaane se table ka ek number badalta hai, aur h ek step neeche aata hai.

### Brute force

Har section ke liye saal gino aur gintiyan sort karo. Ek sawaal n log n ka hai, sabse bade input par lagbhag ek billion steps.

### Optimal

Saare sections offline Mo order me solve karo: pehle l ke block se, phir r se, har block me r ki disha ulat kar. `have[y]` rakho, yaani window me saal y ke coins, aur `atLeast[c]`, yaani kam se kam c coins wale saal. Aane wala coin `have[y]` ko c tak le jaata hai aur `atLeast[c]` me 1 jodta hai. Jaane wala coin purani ginti wali `atLeast` entry se 1 ghatata hai. Table c badhne par sirf girta hai, to h rakho: jab tak `atLeast[h + 1] ≥ h + 1` upar jao, aur jab tak `atLeast[h] < h` neeche aao. Ek section ke steps hile hue coins se zyada nahi hote, bas thode aur.

## Code likho

Input padho, `shineScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shine-score-of-coin-trays-run]]

Time complexity O((n + q) · √q) hai aur extra space O(n + q) hai.

Aam galti: ek section ke liye h ko sirf ek step khiskana. Do sections ke beech bahut coins hil sakte hain.

**Jab ginti ek se badalti hai, to "kam se kam c" wala table ek hi jagah badalta hai.**
