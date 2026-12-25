## Samasya

**Text ki wo windows gino jinme rule ke muqable at most k slips hain, aur pehli batao.**

```text
Input    Output
3 1      2 1
ab
c
d
acdbce
```

`acd` teeno positions me fit hai. `bce` me `b` aur `c` fit hain par `e`, `d` nahi, to ek slip hai. Baaki do windows teeno position chookti hain.

## Samasya samjho

- Ek position letters ka set accept karti hai, ek letter nahi.
- At most `k` slips, aur `k` zyada se zyada 3 hai.
- Rule se chhote text me koi window nahi.

> **Note:** Hashing aur prefix function yahan kaam nahi aate, kyunki ek position kai letters accept karti hai.

## Hal tak pahuncho

### Example 1: do positions wala rule

Rule `a`, `b` aur `k = 0`, text `aab`. `a` ke baad bit 0 on hai. Agle `a` par shift use bit 1 par le jaata hai, par wahan `b` chahiye, aur naya bit 0 on hota hai. `b` ke baad bit 1 on hai: poora match, start 2.

**Kyun ye example?** Isse dikhta hai ki ek shift saare aadhe matches ko ek saath aage badhata hai.

### Brute force

Har window ko letter se letter milao: worst case me `n·m = 10^9`, kyunki match hone wali windows jaldi nahi rukti.

### Optimal

`B[c]` me har us rule position ka bit ho jo letter `c` accept karti hai. `D_j` ka bit `i` batata hai ki pehli `i + 1` positions yahan khatam hone wale text se at most `j` slips ke saath match karti hain. Letter `c` par: `D_j` ko left shift karo aur bit 0 set karo, phir `B[c]` wale bits rakho. `j ≥ 1` ke liye purana `D_(j−1)` bhi usi tarah shift karke jodo: ye `c` par ek slip kharch karta hai. Window suspicious hai jab `D_k` ka bit `m − 1` on ho. 64 bit words me ye lagbhag 3·10^7 word steps hai.

## Code likho

Input padho, `findScams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scam-sms-window-few-slips-run]]

Time complexity O(n · (k+1) · m / w), w bits per machine word hai aur extra space O((26 + k) · m / w) hai.

Aam galti: purane ki jagah naya `D_(j−1)` use karna.

**Jab pattern bitset me aa jaye, ek shift saare prefixes ek saath aage badha deta hai.**
