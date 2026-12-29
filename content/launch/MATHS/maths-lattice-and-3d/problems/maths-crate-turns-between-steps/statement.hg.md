Crate ka centre `(0, 0, 0)` hai. `n` turns ki string `plan` di hai; har turn poore crate ka teen axes me se ek ke around quarter turn (90 degree) hai. Turn point `(x, y, z)` ko aise le jaata hai:

- `X`: `(x, -z, y)` par
- `Y`: `(z, y, -x)` par
- `Z`: `(-y, x, z)` par

Chhote letters `x`, `y`, `z` **ulte** turns hain: har ek apne capital wale ko undo karta hai. Axes fixed hain, crate ke saath nahi ghoomte.

`q` sawaalon `l r x y z` me se har ek ke liye naye crate me bolt `(x, y, z)` par hai aur sirf turns `l, l+1, ..., r` isi order me hote hain. **Aakhir me bolt kahan hai?** Turns ke number 1 se shuru hote hain. Sawaal plan ko nahi badalte.

Function `finalSpots(plan, queries)` likho (Python aur C me: `final_spots`) jo har sawaal ka aakhri point lautaye.
