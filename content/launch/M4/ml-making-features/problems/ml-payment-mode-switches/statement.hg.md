Farhan Nashik ki ek kirana dukaan ka billing program likhta hai. Har bill mein do words hain: **payment mode** (jaise `cash` ya `upi`) aur **basket size** (jaise `small` ya `large`). Model sirf numbers padh sakta hai.

Payment modes ka koi kram nahi hota, isliye har mode ko apna ek switch milta hai: bill mein ye mode ho to `1`, nahi to `0`. Basket sizes ka kram hota hai, isliye size ek hi number banta hai, us kram mein uski jagah.

**`switch_rows(old_modes, modes, order, sizes)` likho.** Chaaron words ke 1-D arrays hain.

- `old_modes` mein pichhle saal ke bills ke modes hain. Usme har alag mode ko ek switch column milta hai. Columns modes ke **dictionary order** mein hain.
- `modes` aur `sizes` mein har naye bill ke do words hain.
- `order` mein basket sizes sabse chhote se sabse bade tak hain, har ek ek baar. Pehle ki jagah `0` hai, agle ki `1`, aur aise hi aage.

Whole numbers ka 2-D array return karo jisme har naye bill ki ek row ho: pehle switches, phir ek aakhri column jisme size ki jagah ho.

Naye bill mein do cheezein galat ho sakti hain. Jo mode `old_modes` mein nahi hai, wo **koi switch nahi** jalata: sab `0` rehte hain. Jo size `order` mein nahi hai, uski jagah `-1` hai.
