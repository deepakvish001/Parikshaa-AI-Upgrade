Episodes ke wo sets gino jinka total size `W` se zyada nahi aur total fun kam se kam `F` hai.

`n` episodes hain; episode `i` ka size `s_i` bytes aur fun score `f_i`. **Set** koi bhi group hai, ek bhi nahi se saare `n` tak. Sets alag hain agar koi episode ek me ho aur doosre me nahi.

**Total size zyada se zyada `W` bytes aur total fun kam se kam `F` wale sets print karo.** `F = 0` ho to khaali set bhi ginta hai.

Jaise `W = 5`, `F = 3`, episodes `(6 bytes, fun 9)`, `(2 bytes, fun 1)`, `(3 bytes, fun 3)`: `{3rd}` aur `{2nd, 3rd}` (5 bytes, fun 4) sahi hain, to 2.

Recursive `countSets(i, size, fun)` likho (Python aur C me: `count_sets`) jo episode `i` ko le ya chhode; `size` aur `fun` ab tak ke totals hain. `W` se bada set turant chhod do.

Size `10^9` ho sakta hai, to total `2147483647` se aage ja sakta hai: 64-bit numbers use karo (C++ aur C me `long long`, Java me `long`).
