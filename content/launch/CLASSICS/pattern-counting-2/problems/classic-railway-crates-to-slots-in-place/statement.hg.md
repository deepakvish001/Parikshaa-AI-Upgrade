**Labels ko aise rearrange karo ki abhi slot `i` wala crate, label `v[i]`, slot `idx[i]` me pahunche, sirf O(1) extra memory use karke.** Slots `0` se `n-1` tak numbered hain, aur do crates ka target slot ek jaisa nahi hai. Kuch variables ke alawa tum sirf arrays `v` aur `idx` ko hi badal sakte ho.

Function `rearrange(n, v, idx)` likho jo `v` ko in place badle.
