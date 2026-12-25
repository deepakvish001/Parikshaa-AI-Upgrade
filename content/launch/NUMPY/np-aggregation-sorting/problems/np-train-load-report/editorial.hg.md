## Samasya

**Boardings, exits aur kilometre marks se har station ke baad ka load, gaps aur passenger-kilometres nikalo.**

```text
Input    Output
1        10 8 10
3        5 5
0 5 10   90
10 0 2
0 2 0
```

Loads 10, 8 aur 10 hain; sirf pehle do safar karte hain, har ek 5 km, isliye work 90 hai.

## Samasya samjho

- `on - off` station par hua badlaav hai, andar baithe logon ki ginti nahi.
- Stations se ek gap kam hota hai.

> **Note:** aakhri station ke baad jo log andar hain wo aage safar nahi karte.

## Hal tak pahuncho

### Example 1: do stretches

Marks `1, 4, 6`, boardings `5, 2, 0` aur exits `0, 3, 4` lo. Badlaav `+5, -1, -4` hain, to loads `5, 4, 0`. Gaps 3 aur 2 hain. Work 5 × 3 + 4 × 2 = 23.

**Kyun ye example?** gaps alag alag hain, isliye har stretch ko apna load chahiye.

### Brute force

Ek counter rakho, station dar station chalo, aur use badalne se pehle counter guna abhi tay ki hui distance jodo. Ek hi pass hai, par har station par Python loop chalta hai.

### Optimal

`np.cumsum(on - off)` saare loads ek saath deta hai. `np.diff(km)` `n - 1` gaps deta hai. Gap `i` par `load[i]` safar karta hai, isliye `load[:-1]` ko gaps se multiply karke jodo. Integers bade rakho: loads lakhon tak ja sakte hain.

## Code likho

Input padho, `load_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: gaps ko `load[1:]` ke saath jodna, jisse har stretch ek station khisak jaata hai.

**`cumsum` badlaav ko haalat banata hai aur `diff` positions ko kadam.**
