Railway parcel van me `n` slots ki ek line hai, number `0` se `n-1`, aur har slot me ek crate hai. Slot `i` wale crate par label `v[i]` hai, aur loading chart kehta hai ki use slot `idx[i]` me pahunchna hai. Do crates ka target slot ek jaisa nahi hai.

**Labels ko aise rearrange karo ki har crate apne target slot me ho, sirf O(1) extra memory use karke.** Koi extra rack nahi hai: kuch variables ke alawa tum sirf arrays `v` aur `idx` ko hi badal sakte ho.

Function `rearrange(n, v, idx)` likho jo `v` ko in place badle.
