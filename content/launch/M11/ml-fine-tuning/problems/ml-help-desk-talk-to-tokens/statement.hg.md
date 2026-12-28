Language model sirf numbers ki ek lambi row padhta hai. Help desk ki baat-cheet mein kai turns hote hain, aur har turn ka ek **role** hota hai: `system` (desk ke niyam), `customer` ya `agent`. Khaas numbers, jinhe marks kehte hain, model ko batate hain ki kaun bol raha hai.

| Mark | Number |
|---|---|
| row ki shuruaat | 0 |
| `system` bolta hai | 1 |
| `customer` bolta hai | 2 |
| `agent` bolta hai | 3 |
| block ka ant | 4 |

Asli words ki ids 10 se shuru hoti hain. Row aise banao:

1. Row ek start mark se shuru hoti hai.
2. Agar pehla turn `system` ka nahi hai, ya koi turn hai hi nahi, to sabse aage `default` ids wala system turn lagao.
3. Aas paas ke turns jinka role same hai, **ek block** bante hain. Block matlab role ka mark, phir uske saare turns ki ids kram se, phir end mark. Kisi turn mein ids na bhi hon, tab bhi wo turn gina jaata hai.
4. Agar `open_answer` 1 hai, to ab model ko bolna hai, isliye row agent ke block ke andar rukni chahiye. Aakhri block agent ka ho to uska end mark mat lagao. Agent ka na ho to use hamesha ki tarah band karo aur sabse ant mein agent ka mark `3` jodo.

**`talk_row(turns, default, open_answer)` likho.** `turns` pairs `(role, ids)` ki list hai, jahan `ids` 1-D integer array hai; `default` bhi 1-D integer array hai. Row ko 1-D integer array ke roop mein return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur rows print karta hai.
