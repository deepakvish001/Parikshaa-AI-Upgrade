## Samasya

**Har subtree ke liye wo pairs gino jinka walk unke year marks ke fark se kam nahi.**

```text
Input       Output
5           5 2 0 0 0
1 1 2 2
3 2 9 3 4
```

Rack 3 ka year baaki sab se bahut door hai, to uska koi pair nahi ginta. Baaki paanch pairs ka walk gap se kam nahi.

## Samasya samjho

- Depth `D` wale rack `v` par mudne wale `a` aur `b` ka walk `d_a + d_b - 2D` hai.
- Fark walk ke barabar ho to theek hai.
- Bay me us ke kisi bhi rack par mudne wala har pair aata hai.

> **Note:** Pairs ko us rack par ginna kaafi hai jahan path mudta hai, phir children ke counts upar jodo.

## Hal tak pahuncho

### Example 1: ek turning rack

Rakha hua box `a`, `v` se 1 link neeche, year 10, aur naya box `b`, `v` se 2 links neeche, year 4. Walk 3 aur gap 6, to pair bad hai. `D = 0` par `a` ka `year - depth` 9 hai, aur `b` ka `year + depth - 2D` 6. 9 > 6, to bad me gina jaata hai.

**Kyun ye example?** Dikhta hai ki absolute value har box ke ek number wale test me toot jaata hai.

### Brute force

Har pair ke liye milne wale rack tak chadho. 50000 racks par 10^9 se zyada pairs hain.

### Optimal

Pair bad hai agar `year[a] - year[b]` ya `year[b] - year[a]` walk se bada ho. Ek hi sach ho sakta hai, to dono counts ko rakhe boxes ki ginti se ghatao. Pehla `year[a] - d_a > year[b] + d_b - 2D` banta hai, doosra `year[a] + d_a < year[b] - d_b + 2D`. Dono ke left side par ek-ek Fenwick tree rakho. Heavy child ke trees dobara use karo, har light branch jodne se pehle check karo, aur chain khatam hone par clear karo.

## Code likho

Input padho, `farEnoughPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:archive-box-pairs-walk-covers-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: light branch ke baare me poochne se pehle use jod dena, jisse uske andar ke pairs galat rack par ginte hain.

**Absolute value ko do one-sided bad cases me todo jo saath kabhi nahi hote.**
