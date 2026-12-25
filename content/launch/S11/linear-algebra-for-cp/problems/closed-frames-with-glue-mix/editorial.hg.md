## Samasya

**Har maangi gayi value ke liye us mix wale frames gino.**

```text
Input   Output
3 4 3   1 1 0
1 2 1
2 3 2
3 1 4
1 2 0
7 6 5
```

Rods 1-2-3 mix 7 ka triangle banati hain, aur blocks 1 aur 2 ke beech ki do rods mix 1 ka cycle. Har frame in dono ka combination hai.

## Samasya samjho

- Frame edges ka wo set hai jisme har degree even ho.
- Aise set theek basic cycles ke XOR combinations hain.
- Do frames ke XOR ka mix unke mixes ka XOR hai.

> **Note:** Frames list karne se bahut zyada ho sakte hain, isliye jawab modulo 1000000007 hai.

## Hal tak pahuncho

### Example 1: ek triangle aur ek extra loop

Mixes 2, 2, 3 wala triangle aur mix 3 wala loop lo. Cycle mixes 3 aur 3 hain, to rank 1. Value 0 aur 3 ke 2-2 frames hain.

**Kyun ye example?** Ek hi mix wale do alag cycles dikhate hain ki count kyun divide hota hai.

### Brute force

Rods ke saare `2^m` sets try karo. `m = 30000` par namumkin.

### Optimal

Spanning forest lo. Baaki har rod theek ek cycle band karti hai, aur har frame in cycles ka ek unique XOR hai, to ye `m - n + c` hain. Union-find jo har block se root tak ka XOR rakhe, cycle mix turant deta hai: `value[u] ^ value[v] ^ w`. Un mixes ko rank `r` ke basis me daalo. Cycles ke chunav se mix tak ka map linear hai, to har pahunchne wali value ke `2^(m - n + c - r)` chunav hain aur baaki ke koi nahi.

## Code likho

Input padho, `closedFrames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closed-frames-with-glue-mix-run]]

Time complexity O((n + m) · (α + 30) + q · 30) hai aur extra space O(n) hai.

Aam galti: cycles ki ginti `m - n + 1` lena, jo ek hi connected tukda maan leta hai.

**Linear map apni image ki har value ko barabar baar deta hai.**
