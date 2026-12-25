Ek jaadugar table par `n` band boxes rakhta hai. Har box me ek ball chhupi hai, laal ya neeli. Tumhe ball kabhi nahi dikhti aur wo rang kabhi nahi batata. Tum sirf do boxes `i` aur `j` ki taraf ishaara kar sakte ho. Tab wo batata hai ki dono balls ka rang **same** hai ya nahi.

Ho sakta hai ek rang doosre se zyada boxes me ho. **Koi bhi ek box batao jisme ye zyada wala rang chhupa hai.** Agar laal aur neeli balls theek barabar hain, to jawab `0` do.

Tum zyada se zyada `q` sawaal pooch sakte ho. Ye limit tight hai, par `n` boxes ko kisi bhi tarah bharo, ye kaafi hai.

Function `majorityBox(n, q)` likho (Python aur C me: `majority_box`) jo box ka number ya `0` lautaye. Iske andar `ask(i, j)` call karo, jo starter me diya hai:

- `1 ≤ i, j ≤ n`. Agar box `i` aur `j` me same rang hai to ye true lautata hai, nahi to false.
- Har call ek sawaal hai. `q` se zyada sawaal poochne par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me chhupe hue rang hain kyunki `ask` ko unki zaroorat hai. Tumhare function ko unhe nahi padhna hai.
