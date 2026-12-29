Sirf do shapes dekh kar batao ki operation un par chalega ya nahi, aur nahi to kaunse axes takraate hain.

**Shape** sizes ka tuple hai, har axis ka ek; axes 0 se gine jaate hain.

- `matmul` (matrix product): yahan dono shapes me 2 axes hain. Pehli ke axis 1 ka size doosri ke axis 0 ke barabar hona chahiye. Shapes `(p, q)` aur `(q, s)` se `(p, s)` banta hai.
- `concatenate` (`axis` par jodna): dono me axes ki ginti same ho, aur `axis` ko **chhod kar** har axis par size barabar ho. Result me sizes wahi rehte hain, aur `axis` par dono sizes jud jaate hain. `axis` negative ho sakta hai: `-1` aakhri axis, `-2` usse pehle wala.

**`check_shapes(op, a, b, axis)` likho.** `op` `"matmul"` ya `"concatenate"` hai, `a` aur `b` tuples hain, aur `matmul` ke liye `axis` `None` hai.

**Do cheezein return karo:**

- ho sakta ho to `"fits"` aur result ki shape;
- nahi to `"clash"` aur pairs `(i, j)` ki list: `a` ka axis `i` `b` ke axis `j` ke barabar hona chahiye tha, par nahi hai. **Saare** aise pairs do, chhota `i` pehle. Dono me axes ki ginti alag ho to list khaali.

Size 1 ke liye koi khaas niyam nahi. Aas paas ka program cases padhta hai aur results print karta hai.
