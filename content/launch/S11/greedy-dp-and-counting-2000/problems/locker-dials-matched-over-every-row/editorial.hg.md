## Samasya

**Saare blocks par wo kam se kam turns jodo jinse block ke dials barabar ho jaayein.**

```text
Input   Output
3       5
2 4 3
```

Sirf do ya zyada lockers wale blocks ka cost hai: `2 4` ka 2, `4 3` ka 1 aur `2 4 3` ka 2, to sum 5 hai.

## Samasya samjho

- `a[i]` dial `i` ka number hai, 1 se 30 tak.
- Ek turn ek dial ko 1 se badalta hai.
- Har block ka cost us block ke sabse achhe common number se hai.

> **Note:** Sabse achha common number block ka median hai. Usse door jaane par fayda kam dials ko aur nuksaan zyada ko hota hai.

## Hal tak pahuncho

### Example 1: chhote dials ke beech ek bada dial

`1 1 5` lo. Median 1 hai, to sirf aakhri dial 4 baar ghoomta hai. Threshold 1, 2, 3 aur 4 par kaato: har baar ek dial upar hai aur do nahi, to har threshold 1 deta hai, total 4.

**Kyun ye example?** Isse dikhta hai ki cost har threshold ke ek chhote hisse me toot jaata hai.

### Brute force

Har block ko sort karke median se distances jodo. 100000 lockers me 5 billion blocks hain, to unhe padhna bhi bahut slow hai.

### Optimal

Block ka cost har threshold `t` par min(`t` se upar wale dials, baaki dials) ka sum hai. Dial ko `+1` ya `-1` do aur prefix sums `P` lo. Block ke liye chhota count `(length − |P[r] − P[l−1]|) / 2` hai. Saare blocks ki lengths ka sum formula se milta hai. Distances ke liye `P` par chalo aur yaad rakho ki pichhle kitne prefixes abhi ki value ke neeche, barabar aur upar hain. 1 ka step total distance ko O(1) me badalta hai. Sirf exact total ko aadha karo, phir modulus lo.

## Code likho

Input padho, `totalTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:locker-dials-matched-over-ever-run]]

Time complexity O(30 · n) hai aur extra space O(n) hai.

Aam galti: 2 se divide karne se pehle modulus le lena.

**Median ka cost haan/na sawaalon ka sum hai, har threshold ka ek.**
