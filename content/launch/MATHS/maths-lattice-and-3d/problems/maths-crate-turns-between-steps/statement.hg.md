Railway ke maal godown me ek crane ek bada crate pakde hai. Crate ka centre point `(0, 0, 0)` hai. Crane ke paas likha hua plan hai: `n` turns ki string `plan`. Har turn poore crate ka centre se guzarte teen axes me se ek ke around quarter turn (90 degree) hai.

Ek turn crate ke point `(x, y, z)` ko aise le jaata hai. `X`: `(x, -z, y)` par. `Y`: `(z, y, -x)` par. `Z`: `(-y, x, z)` par. Chhote letters `x`, `y`, `z` **ulte** turns hain: har ek apne capital wale ko undo karta hai. Axes godown ke saath fixed hain, crate ke saath nahi ghoomte.

Tumhe `q` sawaal `l r x y z` milte hain. Ek naya crate lo jisme bolt `(x, y, z)` par hai aur plan ke sirf turns `l, l+1, ..., r` isi kram me karo. **Aakhir me bolt kahan hai?** Turns ka number 1 se shuru hota hai. Sawaal plan ko nahi badalte.

Function `finalSpots(plan, queries)` likho (Python aur C me: `final_spots`) jo har sawaal ka aakhri point lautaye.
