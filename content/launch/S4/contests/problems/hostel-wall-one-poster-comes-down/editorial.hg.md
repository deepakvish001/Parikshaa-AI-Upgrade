## Samasya

**Wo ek poster chuno jise utaarne par sabse zyada tiles khaali hon.**

```text
Input     Output
4 6 4     14 3
1 1 2 3
1 2 2 4
3 3 4 6
1 5 1 6
```

Chhe tiles khaali hain. Poster 3 aath aisi tiles dhakta hai jinhe koi aur nahi chhoota, sabse zyada, to deewar par 14 khaali tiles ho jaati hain.

## Samasya samjho

- Do ya zyada posters ke neeche wali tile dhaki hi rehti hai, chahe koi bhi utre.
- Theek ek poster ke neeche wali tile tabhi khaali hoti hai jab wahi poster utre.
- Jawab hai abhi ki khaali tiles plus chune hue poster ki akeli tiles.

> **Note:** Har poster ko tile-tile rangne me 4 · 10^10 steps lag sakte hain.

## Hal tak pahuncho

### Example 1: bada poster jo zyaadatar chhupa hai

1 by 6 ki deewar par posters columns 1-6, 1-4 aur 5-5 par. Ginti 2 2 2 2 2 1 hai. Sirf column 6 ek baar dhaka hai, poster 1 se. To poster 1 se 1 tile khaali hoti hai aur jawab `1 1` hai.

**Kyun ye example?** Bade poster se bada faayda zaroori nahi: uska size ye nahi batata ki upar-neeche kya hai.

### Brute force

Har poster ko baari-baari hataao aur baaki sab dobara rango. 40000 posters ke liye bahut slow.

### Optimal

Har poster ke chaar corners par +1 aur -1 jodo aur running sum lo: har tile ko apni ginti pata chal jaati hai. Ginti 1 wali tiles par 1 rakho aur 2D prefix sum banao. Har poster ka faayda ek rectangle sum hai.

## Code likho

Input padho, `removeOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-wall-one-poster-comes-d-run]]

Time complexity O(R · C + k) hai aur extra space O(R · C) hai.

Aam galti: sabse bada poster chunna, ya pehle se khaali tiles bhoolna.

**Pucho ki ek cheez hataane par kya badalta hai: yahan sirf theek ek baar dhake cells.**
