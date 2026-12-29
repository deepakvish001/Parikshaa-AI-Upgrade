Chhallon ko `s` se `t` tak le jaane ki sabse kam moves batao, modulo `1000000007`.

- Teen khambe `A`, `B`, `C` gole me hain, aur `n` alag size ke chhalle; chhalla `1` sabse chhota, `n` sabse bada.
- Har khambe par bada chhalla hamesha chhote ke neeche.
- Ek **move** kisi khambe ka upar wala chhalla **gole ke agle khambe** par rakhti hai: sirf `A` se `B`, `B` se `C`, ya `C` se `A`.
- Chhalla kabhi chhote chhalle par nahi.
- `s_i` chhalle `i` ka abhi ka khamba hai; `t` batata hai kahan chahiye.

Ye hamesha mumkin hai.

Function `ringMoves(s, t)` likho (Python aur C me: `ring_moves`). **Moves ki ginti modulo `1000000007` return karo.**
