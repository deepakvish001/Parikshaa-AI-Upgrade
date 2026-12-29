Tumhe masts ki heights `h[1], ..., h[n]` di hain. Lagaatar masts ka stretch `l..r` (`l ≤ r`) **bookended** hai jab `h[l] = h[r] = max(h[l..r])`: dono sire sabse unche hon. Beech ke masts siron jitne unche ho sakte hain, zyada nahi.

**Bookended stretches ki ginti print karo.** Akela mast bhi ginta hai.

`bookendStretches(h)` function likho (Python aur C me: `bookend_stretches`). `10^5` masts par har stretch check karna bahut slow hai: stack use karo. Ginti `5000050000` tak ja sakti hai, isliye 64-bit integers use karo.
