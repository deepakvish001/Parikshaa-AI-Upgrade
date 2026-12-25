## Samasya

**Junction 1 ki zameen se junction n tak sabse tez safar nikaalo, jahan sirf chadhne me time lagta hai.**

```text
Input      Output
3 3        11
1 2 3 5
2 3 1 4
1 3 10 1
```

Seedha level 10 tak chadhkar ek sadak lena 11 ka hai. Junction 2 wala raasta 12 ka hai.

## Samasya samjho

- Sadak tumhe shuru se aakhir tak apne level par rakhti hai.
- Junction par level badal sakte ho: upar ki cost difference, neeche muft.
- Wo level 0 se shuru karti hai, isliye pehli chadhai me time lagta hai.

> **Note:** Junction ka best time kaafi nahi, kyunki upar ke level par pahunchna baad ki chadhai bacha sakta hai.

## Hal tak pahuncho

### Example 1: neeche wali sadak ke baad upar wali

Junction 2 par time 4 me level 1 par (1 chadhai, 3 safar), ya time 9 me level 8 par (8 chadhai, 1 safar) pahunch sakte hain. Agli sadak level 8 par hai aur 1 minute leti hai. Pehle se cost `4 + 7 + 1 = 12`, doosre se `9 + 0 + 1 = 10`. Baad me pahunchna jeetta hai.

**Kyun ye example?** Isse dikhta hai ki level state ka hissa hona chahiye.

### Brute force

Har (junction, level) jodi ka best time rakho aur saari sadkon ko relax karte raho. 50000 sadkon ke liye ye bahut zyada steps hain.

### Optimal

Har junction aur wahan ki sadak ke level ki jodi ka node banao. Junction ke levels sort karke padosiyon ko jodo: upar ki cost difference, neeche muft. Lambi chadhai chhoti chadhaiyon ka jod hai, isliye aur edges nahi chahiye. Karib 100000 nodes se zyada nahi bante. Junction 1, level 0 se Dijkstra chalao.

## Code likho

Input padho, `fastestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hill-town-roads-climb-up-slide-run]]

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: har state se har sadak try karna. Vyast junction par ye quadratic hai.

**Jab transfer cost ek line par doori ho, to sirf line ke padosi jodo.**
