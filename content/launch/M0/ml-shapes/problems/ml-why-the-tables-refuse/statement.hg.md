School apne marks bahut saari NumPy tables mein rakhta hai. Jab do tables aapas mein fit nahi hoti, NumPy **shape error** dekar ruk jaata hai. Tum wo helper likhoge jo sirf dono shapes dekh kar wajah batata hai.

**Shape** sizes ka tuple hai, har axis ke liye ek size. Axes 0 se gine jaate hain. Kaam do tarah ke hain:

- `matmul`, yaani matrix product. Yahan dono shapes mein 2 axes hain. Pehli table ki har row doosri ke har column se milti hai, isliye pehli ke axis 1 ka size doosri ke axis 0 ke barabar hona chahiye. Shapes `(p, q)` aur `(q, s)` se `(p, s)` banta hai.
- `concatenate`, yaani `axis` naam ke ek axis par jodna. Dono mein axes ki ginti barabar honi chahiye. `axis` ko **chhod kar** har axis par sizes barabar hone chahiye. Result ke sizes wahi rehte hain, aur `axis` par dono sizes jud jaate hain. `axis` negative ho sakta hai: `-1` aakhri axis hai, `-2` usse pehle wala.

**`check_shapes(op, a, b, axis)` likho.** `op` ya to `"matmul"` hai ya `"concatenate"`, `a` aur `b` tuples hain, aur `matmul` ke liye `axis` `None` hai. Do cheezein return karo:

- `"fits"` aur result ka shape, agar kaam ho sakta hai;
- `"clash"` aur pairs `(i, j)` ki list, agar nahi: `a` ka axis `i` aur `b` ka axis `j` barabar hone chahiye the, par nahi hain. Aise **saare** pairs do, sabse chhota `i` pehle. Agar dono mein axes ki ginti alag hai, to list khaali hai.

Size 1 ke liye yahan koi alag niyam nahi hai. Function ke aas paas ka program cases padhta hai aur result print karta hai.
