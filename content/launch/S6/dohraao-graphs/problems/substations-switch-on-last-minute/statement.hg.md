**Wo minute batao jab har substation on ho chuka ho.** Agar rules gol ghoomte hain, to jawab `-1` hai.

- `n` substations hain. Substation `i` ko chalu hone me `t_i` minute lagte hain.
- `m` rules `u v` hain: substation `v` tabhi chalu hona shuru kar sakta hai jab substation `u` poori tarah on ho.
- Substation jinka intezaar karta hai wo sab on hote hi shuru ho jaata hai. Ek saath kitne bhi chalu ho sakte hain.
- Saara kaam minute `0` par shuru hota hai.

`gridReady(n, t, rules)` likho (Python aur C me: `grid_ready`) jo wo minute lautaye.
