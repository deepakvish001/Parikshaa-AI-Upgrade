Riya college hostel me rehti hai. Diwali par ghar jaane wali lambi train yatra se pehle, wo hostel Wi-Fi par kuch episodes download karna chahti hai taaki raaste me dekh sake. Uska data pack zyada se zyada `W` bytes deta hai.

`n` episodes hain. Episode `i` ka size `s_i` bytes hai aur fun score `f_i`. Riya chahti hai ki download kiye episodes ka kul fun **kam se kam `F`** ho, taaki 30 ghante ki yatra boring na ho.

Ek **set** episodes ka koi bhi group hai, ek bhi nahi se lekar saare `n` tak. Do sets alag hain agar koi episode ek me hai aur doosre me nahi. Download ka kram maayne nahi rakhta.

**Print karo ki kitne sets ka kul size zyada se zyada `W` bytes aur kul fun kam se kam `F` hai.** Agar `F = 0`, to khaali set (wo kuch download nahi karti) bhi gina jaata hai.

Jaise, `W = 5` aur `F = 3` aur episodes `(6 bytes, fun 9)`, `(2 bytes, fun 1)`, `(3 bytes, fun 3)` ke saath, pehla episode akela hi bahut bada hai. Baaki sets me se `{3rd}` (fun 3) aur `{2nd, 3rd}` (5 bytes, fun 4) achhe hain, to jawab 2 hai.

Ek recursive function `countSets(i, size, fun)` likho (Python aur C me: `count_sets`). Ye episode `i` ka faisla karta hai: use lo ya chhodo. `size` aur `fun` ab tak liye gaye episodes ke totals hain. Jo set pehle se `W` se bada hai use turant chhoda ja sakta hai, kyunki sizes sirf badhte hain.

Ek size `10^9` bytes tak ho sakta hai, to kul `2147483647` paar kar sakta hai. Totals ke liye 64-bit numbers lo (C++ aur C me `long long`, Java me `long`).
