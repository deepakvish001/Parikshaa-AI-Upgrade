## Samasya

**Wo sabse bada level batao jiske liye kam se kam k din ke kisi stretch ke do tihai din us level ya usse upar hon.**

```text
Input                  Output
7 4                    38
31 40 38 25 39 41 22
```

38 par din 2 se 6 me paanch me se chaar din garam hain. 39 par 4 ya zyada dinon ka koi stretch do tihai garam nahi, to jawab 38 hai.

## Samasya samjho

- Level `v` par din garam hai jab uska temperature `v` ya zyada ho.
- Do tihai ka matlab `3 · hot ≥ 2 · length`.
- Stretch `k` se lamba bhi ho sakta hai.

> **Note:** Level ghatane se koi garam din thanda nahi banta, to `v` ke jawab pehle haan, haan, haan, phir nahi, nahi hote hain.

## Hal tak pahuncho

### Example 1: paanch din

Temperatures 8, 3, 8, 8, 2 lo, k = 4 aur v = 8. Weights +1, -2, +1, +1, -2 hain. Din 1 se 4 ka sum 1 hai, jo negative nahi, to level 8 chalta hai.

**Kyun ye example?** Isse dikhta hai ki share wala niyam ek simple sum kaise ban jaata hai.

### Brute force

Kam se kam k din wala har stretch dekho aur uska best level nikaalo. 100000 dinon me karib 5 billion stretches hain.

### Optimal

`v` par binary search karo. Ek `v` ke liye garam din ko `+1` do, warna `-2`. Stretch tab achha hai jab uska sum `≥ 0` ho, yaani prefix sums me `P[j] ≥ P[i]`. `j` ko aage badhao aur `i ≤ j - k` wala sabse chhota `P[i]` rakho. Agar `P[j]` usse kam nahi, to level chalta hai.

## Code likho

Input padho, `heatLevel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heatwave-level-two-thirds-days-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf theek `k` din wale stretches check karna. `k + 1` ya zyada wala stretch tab bhi paas ho sakta hai jab koi chhota na ho.

**Kam se kam do tihai ka share, +1 aur -2 weights ke saath, zero ya zyada ka sum ban jaata hai.**
