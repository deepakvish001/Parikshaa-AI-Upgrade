## Samasya

**Log ko `m` ke chunks me sort karo, ek baar me zyada se zyada `f` runs merge karo, aur sabse kam passes aur sorted log print karo.**

```text
Input                  Output
7 2 2                  2
50 20 40 10 70 30 60   10 20 30 40 50 60 70
```

Chunks se 4 runs bante hain. Ek baar me 2 merge karne par pass 1 ke baad 2 runs aur pass 2 ke baad 1 run bachta hai.

## Samasya samjho

- Run matlab ek sorted chunk. Aise `ceil(n / m)` runs hote hain.
- Ek pass `r` runs ko `ceil(r / f)` runs bana deta hai.
- Agar `n ≤ m` hai to passes 0 hain.

> **Note:** Chhota aakhri chunk bhi ek run hai aur use ginna zaroori hai.

## Hal tak pahuncho

### Example 1: ek baar me teen runs

`n = 10`, `m = 1`, `f = 3` lo. 10 runs hain. Pass 1 ke baad 4 bachte hain (teen poore groups aur ek akela run). Pass 2 ke baad 2. Pass 3 ke baad 1. To 3 passes chahiye, jabki 9 runs hote to sirf 2 lagte.

**Kyun ye example?** Sirf ek extra run se poora ek extra pass lag jaata hai. Neeche round karne wali galti yahin pakdi jaati hai.

### Brute force

Group merge karte waqt har run ka front dekho aur sabse chhota lo. Har output number par har run ko ek baar dekhna padta hai. Ek-ek line ke 100000 runs ho to karib 5 billion baar dekhna, bahut slow.

### Optimal

Group ke har run ka front number min-heap me rakho. Sabse chhota nikaalo, likho, aur usi run ka agla number daal do. Har number ka kharcha `O(log f)` hai. Har group me poore `f` runs merge karne se ginti sabse tezi se ghat-ti hai, isliye passes sabse kam hote hain. Interviewer aage pooch sakta hai ki har run ke liye chhote read buffer ke saath merge kaise karoge.

## Code likho

Input padho, `externalSort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-ward-log-sort-in-chunk-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: runs ko `n // m` maanna, ya chunk sort ko bhi pass ginna.

**Jo memory me aaye use sort karo, phir fronts ko heap se merge karo.**
