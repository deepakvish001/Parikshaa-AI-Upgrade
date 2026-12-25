Ek screening line par ek suspicion meter hai. Uske dial par sirf `0` se `H` tak ki values hain. `n` bags ek tay kram me hain, aur bag `i` ka score `d[i]` hai. Bag `i` screen hone par meter `v` se `v + d[i]` par jaata hai, lekin **dial ke siron par ruk jaata hai**: `0` se chhota result `0` ban jaata hai, aur `H` se bada result `H`.

`q` operations kram se chalao:

- `1 i v`: bag `i` ka score sudhaar kar `v` kiya jaata hai.
- `2 l r g`: ek supervisor bags `l, l+1, ..., r` ko isi kram me screen karega aur chahta hai ki ant me meter **kam se kam `g`** dikhaye. **Meter `0` se `H` tak ki kis sabse chhoti value se shuru ho sakta hai?** Koi bhi start kaam na kare to jawab `-1` hai.

Sawal se koi score nahi badalta.

Function `smallestStarts(n, H, d, ops)` likho (Python aur C me: `smallest_starts`) jo type 2 operations ke jawab lautaye.
