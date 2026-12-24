## Samasya

**Wo pehla second batao jab ambulance junction n par ho sakti hai.**

```text
Input       Output
4 4         11
1 2 3 2 5
2 4 4 2 5
1 3 6 1 0
3 4 7 1 0
```

2 tak 3 seconds lagte hain. Wahan signal cycle 7 hai, to second 3 red hai aur agli green 7 par. Phir 4 seconds aur, yaani 11.

## Samasya samjho

- Signal sirf road me ghuste waqt maayne rakhta hai.
- Rukna tumhari marzi hai par time lagta hai.
- Times `int` ki range paar karte hain.

> **Note:** Junction par jaldi pahunchna kabhi bura nahi, kyunki baad wale pal tak ruk hi sakte ho.

## Hal tak pahuncho

### Example 1: ek signal jo abhi red hua hai

`g = 4`, `r = 6`, `len = 2` wali road par second 4 par pahunche. Cycle 10 hai, aur 4, 4 se chhota nahi, to 10 tak ruko aur 12 par pahuncho.

**Kyun ye example?** Yahi wo second hai jahan `<` aur `<=` alag jawab dete hain.

### Brute force

Saari roads dono taraf se relax karo jab tak kuch na badle. Ulti likhi lambi chain me hazaaron passes lagte hain, lagbhag 600000000 road checks.

### Optimal

Har junction ka sabse jaldi arrival rakho aur heap se sabse chhota uthao. Har road ke liye `x = t mod (g + r)` nikaalo. `x < g` ho to abhi chalo, warna `t + g + r - x` par. `len` jodo aur padosi update karo.

## Code likho

Input padho, `earliestArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ambulance-and-signal-cycles-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: sirf `len` jodna, ya time `int` me rakhna.

**Road ki cost pahunchne ke time par nirbhar ho tab bhi Dijkstra chalta hai, jab tak jaldi pahunchna nuksaan na kare.**
