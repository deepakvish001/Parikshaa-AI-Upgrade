## Samasya

**Jab har stay ke pehle minute free hon, to har poochhi range mein kitne paid car-minutes hain?**

```text
Input       Output
1           30
2 3 5       9
0 10        0
20 30
0 12 40
100 18 50
```

Paid hisse 5 se 20 aur 15 se 30 hain. Range 12 se 18 pehle se 6 minute aur doosre se 3 minute kaatti hai.

## Samasya samjho

- Car ka paid time `come + g` se `go` tak hai, aur agar wo baad mein nahi to khaali.
- Cars judti hain, isliye overlap karti cars alag alag gini jaati hain.

> **Note:** sort karne se pehle khaali stays hata do.

## Hal tak pahuncho

### Example 1: pehle aur baad

Paid stays 2 se 6 aur 4 se 5. Minute 5 se pehle `(5 - 2) + (5 - 4) = 4` minute hain, kyunki 5 se chhota koi end nahi. Minute 8 se pehle starts `6 + 4 = 10` dete hain aur ends `2 + 3 = 5` wapas lete hain. To range 5 se 8 mein `5 - 4 = 1` minute hai.

**Kyun ye example?** isse dikhta hai ki ek answer do totals ka difference hai.

### Brute force

Har sawaal ke liye har car dekho. Ye `25000 × 25000 = 6 * 10^8` kadam hain, time limit se bahut zyada.

### Optimal

Time `x` se pehle ek stay `x - start` deta hai agar shuru hua, minus `x - end` agar khatam bhi hua. Sab stays jodne par pehla hissa `k * x` minus `x` se chhote `k` starts ka sum hai; `k` `np.searchsorted` se aur sum prefix array se. Ends waise hi. Starts aur ends alag sort ho sakte hain, kyunki formula ko jodi jaanne ki zaroorat nahi. Answer = `b` se pehle ka total minus `a` se pehle ka total.

## Code likho

Input padho, `paid_minutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: `g` se chhote stays rakhna, jisse negative lengths banti hain.

**Har range ko do "x se pehle sab kuch" sawaal banao, phir sabko ek saath binary search karo.**
