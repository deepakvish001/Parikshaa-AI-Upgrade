## Samasya

**Line ko a se b boriyon wale zyada se zyada k chakkaron me baanto taaki sabse bhaari chakkar sabse halka ho.**

```text
Input         Output
6 3 2 3       9
2 2 8 1 1 6
```

Plan 2+2, 8+1, 1+6 ke chakkar 4, 9 aur 7 kg ke hain, to strain 9 hai.

## Samasya samjho

- Chakkar padosi boriyan lete hain aur order wahi rehta hai.
- Dono size ke niyam har chakkar par lagte hain, aakhri par bhi.
- `-1` sirf sizes par depend karta hai, wazan par nahi.

> **Note:** Jo plan ek limit par chalta hai, wo badi limit par bhi chalta hai, to limits pehle na aur phir haan hoti hain.

## Hal tak pahuncho

### Example 1: greedy ek akeli bori chhod deta hai

1 kg ki 4 boriyan, `a = 2`, `b = 3`, `k = 2` lo. Limit 3 par bharte jaao to 3 boriyan jaati hain aur 1 bachti hai, jo niyam todti hai. Plan 2+2 limit 2 par chalta hai.

**Kyun ye example?** Isse dikhta hai ki size ka niyam seedha check fail kar deta hai.

### Brute force

Har limit aazmao aur har ek ke liye har aakhri chakkar ka har size dekho. Ye bahut slow hai.

### Optimal

Limit `x` par binary search karo. Check ke liye `f[i]` pehli `i` boriyon ke sabse kam chakkar maano. Aakhri chakkar kisi `j` ke baad shuru hota hai jahan `i-b <= j <= i-a` ho aur wazan `pre[i]-pre[j]` `x` tak ho. Sabse chhota allowed `j` sirf right chalta hai, aur sabse bada bhi. To deque range ka sabse chhota `f[j]` rakhta hai, aur ek check `O(n)` ka hai. Jawab tab hai jab `x` = kul wazan par `f[n] <= k` ho.

## Code likho

Input padho, `lightestLimit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-trips-with-size-limits-run]]

Time complexity O(n log S) hai aur extra space O(n) hai.

Aam galti: har chakkar limit tak bharna, jisse aakhir me `a` se kam boriyan bach sakti hain.

**Minimum size se greedy toote, to limit ko DP se check karo.**
