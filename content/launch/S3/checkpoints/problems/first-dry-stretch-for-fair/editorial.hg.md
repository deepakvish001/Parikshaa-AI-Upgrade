## Samasya

**Wo pehla din batao jahan se lagataar k din dry hain.**

```text
Input     Output
1         4
7 3
SCRCSSR
```

Forecast SCRCSSR hai aur k = 3. Pehle do din dry hain par rain unhe tod deta hai. Din 4 se 6 dry hain, to jawab 4 hai.

## Samasya samjho

- `S` aur `C` dry hain, sirf `R` nahi.
- Fair ke din ek ke baad ek hone chahiye.
- Jawab me din 1 se gine jaate hain.

> **Note:** Bas aaj par khatam hone wale dry run ki length chahiye, uske letters nahi.

## Hal tak pahuncho

### Example 1: tuta hua run aur phir lamba run

`k = 2` aur forecast RSRCC lo. Run 0, 1, 0, 1, 2 hota hai. Din 5 par 2 hota hai, to fair din 4 se shuru hota hai.

**Kyun ye example?** Beech ka akela dry din dikhata hai ki reset sach me zaroori hai.

### Brute force

Har start din try karo aur uske k letters check karo. n = 100000 aur k = 50000 par ye 2.5 billion checks le sakta hai.

### Optimal

Ek baar chalo. `R` par `run` ko 0 karo, warna 1 jodo. Jaise hi `run == k` ho, is run ka start lautao. Pehle walk khatam ho jaaye to -1.

## Code likho

Input padho, `fairStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-dry-stretch-for-fair-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: wo din lautana jab run poora hua, jo `k - 1` din late hai.

**"Lagataar k" ke liye ek counter rakho aur chain tootte hi reset karo.**
