**Aise positive poore numbers `p` aur `q` dhoondo jinka ratio chhapi value deta hai, aur `q` jitna ho sake chhota ho.** Agar us `q` ke saath kai `p` chalte hain, to sabse chhota `p` lo.

- Gear ratio `p / q` **point ke baad theek `d` digits tak round** hota hai, aur aadha upar round hota hai.
- To chhapi value `v` ka matlab hai `v - 0.5 * 10^-d ≤ p / q < v + 0.5 * 10^-d`.
- `p` aur `q` kitne bhi bade ho sakte hain.
- Value do poore numbers me di jati hai: `x`, yaani bina point wali chhapi value, aur `d`. Jaise chhapi value `3.14` ka matlab `x = 314`, `d = 2`.

Function `smallestGear(x, d)` likho (Python aur C me: `smallest_gear`) jo `p` aur `q` lautaye.
