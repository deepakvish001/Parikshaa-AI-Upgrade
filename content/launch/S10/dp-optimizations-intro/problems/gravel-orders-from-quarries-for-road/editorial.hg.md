## Samasya

**Quarries se kam se kam `W` tonne laane ka sabse chhota kharcha batao.**

```text
Input      Output
2 5        20
2 4 10 1
3 3 2 2
```

Pehli quarry 2 se 4 tonne deti hai aur doosri theek 3. Sirf dono milkar 5 tak pahunchti hain, aur sabse sasta jod 2 plus 3 hai, kharcha 12 aur 8.

## Samasya samjho

- Har quarry ya to use nahi hoti, ya ek baar `lo` se `hi` ke beech ke order ke saath.
- Order ka kharcha fee plus rate guna tonnes hai.
- Total `W` se bada ho sakta hai.

> **Note:** Kam rate ka fayda nahi agar minimum order bahut zyada khareedne par majboor kare. Isliye quarries ka koi greedy kram kaam nahi karta.

## Hal tak pahuncho

### Example 1: ek order jo aage nikalna hi padta hai

W ko 7 lo, aur do quarries jo theek 4 tonne bechti hain. Ek se sirf 4 milte hain, to dono chahiye aur 8 tonne khareede jaate hain. "7 ya zyada" wali state ise pakadti hai. Sirf exact total wali table -1 print karti.

**Kyun ye example?** Isse dikhta hai ki aakhri state baaki se alag hai, kyunki har bada total usi me aata hai.

### Brute force

Har total ka best kharcha rakho, aur har quarry ke liye har total se har order size try karo. W = 10^4 aur 100 quarries par ye karib 10^10 steps hai.

### Optimal

`dp[w]` w tonne ka sabse chhota kharcha hai. Ek quarry ke liye `new[w]`, `dp[w]` aur `dp[u] + fee + rate · (w − u)` me se chhota hai, jahan u `w − hi` aur `w − lo` ke beech hai. Ise `(dp[u] − rate · u) + fee + rate · w` likho. Sirf bracket u par tika hai, aur w badhne par u ki window right khisakti hai, to badhti values wali queue uska minimum deti hai. State W ka matlab "W ya zyada" hai: har purane u ke liye jise sabse bada order W tak utha sake, order `max(lo, W − u)` hai. Har quarry par kaam O(W) hai.

## Code likho

Input padho, `cheapestGravel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gravel-orders-from-quarries-fo-run]]

Time complexity O(n · W) hai aur extra space O(W) hai.

Aam galti: usi row me update karna. Tab ek quarry se do baar order ho jaata hai. Purani row padho aur nayi likho. Kharche 64 bits me rakho.

**Jab ek item amounts ki range me liya ja sake, to purani state wala hissa key me daalo, aur window khiskao.**
