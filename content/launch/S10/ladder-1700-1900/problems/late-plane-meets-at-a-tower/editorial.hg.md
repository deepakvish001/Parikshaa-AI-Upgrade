## Samasya

**Do planes me se ek late chalta hai; wo pehla minute batao jab dono ek hi tower par hon.**

```text
Input         Output
6 4           3
2 3 4 5 3 3   -1
1 4 5         2
1 4 1         1
1 6 1
6 2 0
```

Pehle sawaal me plane A 1, 2, 3, 4 jaata hai aur minute 3 par tower 4 par hai, B ke nikalne se pehle.

## Samasya samjho

- `t ≤ w` tak plane B nahi hilta.
- `w` ke baad dono har minute ek step chalte hain, to ek baar tower same hua to saath rehte hain.
- Har tower aakhir me theek ek loop me jaata hai.

> **Note:** Wait ek billion minute tak ho sakta hai, to kisi plane ko step step nahi chala sakte.

## Hal tak pahuncho

### Example 1: teen tower ka loop

Towers 1, 2, 3 loop banate hain. a = 1, b = 3, w = 1 poocho. A 1 se chalkar minute 1 par 2 aur minute 2 par 3 par hai. B minute 1 tak hi 3 par hai, phir minute 2 par 1 par. Dono hamesha ek step door hain, to jawab -1.

**Kyun ye example?** Isse dikhta hai ki same loop par hone ka matlab milna nahi hai.

### Brute force

Dono planes ko minute minute chalao. 30000 towers ki chain aur 30000 sawaal par billions of steps.

### Optimal

Har tower ka loop, loop se doori, aur loop towers ki position nikaalo. Pehle wo time nikaalo jab A `b` par pahunchta hai: tail tower ke liye jump se check karo, loop tower ke liye loop tak doori plus loop ke andar steps. Agar wo time `w` tak hai to wahi jawab. Nahi to A ko `w` jump karo. Baad me dono tabhi milte hain jab n aur steps ke baad same tower par hon. Aisa ho to towers alag rehne tak powers of two se dono ko uthao, phir ek jodo.

## Code likho

Input padho, `meetingMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:late-plane-meets-at-a-tower-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: bhool jaana ki A, B ko uske intezaar ke dauraan hi pa sakta hai.

**Jab milne ke baad saath hi rehna ho, to binary lifting pehla time dhoond leti hai.**
