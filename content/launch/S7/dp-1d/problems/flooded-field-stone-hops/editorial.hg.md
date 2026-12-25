## Samasya

**Pehle patthar se aakhri tak lo se hi patthar ki chhalaang se, sirf sookhe pattharon par, raaste gino.**

```text
Input   Output
1 3     3
..#..
```

1 se 3 ki chhalaang par sookhe patthar 0, 1, 3, 4 teen raaste dete hain: 0-1-3-4, 0-1-4 aur 0-3-4. Patthar 2 geela hai.

## Samasya samjho

- `.` sookha hai aur `#` paani me dooba.
- Chhalaang `lo` se `hi` patthar aage jaati hai.
- Pehla aur aakhri patthar sookhe hain.

> **Note:** Doobe patthar ke 0 tareeke hain, par usse upar se kooda ja sakta hai.

## Hal tak pahuncho

### Example 1: beech me ek geela patthar

`...#.` lo 1, hi 2 ke saath lo. ways[0] = 1, ways[1] = 1, ways[2] = 2, ways[3] = 0, aur ways[4] = ways[2] + ways[3] = 2.

**Kyun ye example?** Geela patthar kuch nahi jodta, par paar ho jaata hai.

### Brute force

Har patthar se har chhalaang try karke ant wale raaste gino. Raaste n ke saath exponential badhte hain.

### Optimal

Patthar `i` tak aakhri chhalaang `i - hi` se `i - lo` ki window se shuru hoti hai. To `ways[i]` us window ka jod hai, ya `i` geela ho to 0. `sums[j]` pehli `j` values ka total ho, to window `sums[i-lo+1] - sums[max(0, i-hi)]` hai. Subtract ke baad `mod` jodo, kyunki sums remainders me rakhe hain.

## Code likho

Input padho, `countCrossings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flooded-field-stone-hops-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: window ki har value ek-ek jodna, jo chaudi window ke liye bahut slow hai.

**Pichhle jawabon ki sliding window ka jod prefix sum ka kaam hai.**
