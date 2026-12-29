Help desk ki baat-cheet ko chat template se token ids ki ek lambi row me badlo. Har turn ka ek **role** hai: `system` (desk ke rules), `customer` ya `agent`. Khaas numbers, jinhe marks kehte hain, model ko batate hain kaun bol raha hai.

| Mark | Number |
|---|---|
| start of the row | 0 |
| `system` speaks | 1 |
| `customer` speaks | 2 |
| `agent` speaks | 3 |
| end of a block | 4 |

Asli words ki ids 10 se upar hain. Row aise banao:

1. Row ek start mark se shuru hoti hai.
2. Agar pehla turn `system` ka nahi, ya koi turn hi nahi, to aage `default` ids wala system turn lagao.
3. Saath saath wale same role ke turns **ek block** banate hain. Block: role ka mark, phir uske saare turns ki ids order me, phir end mark. Turn me ids na hon, ye ho sakta hai; wo phir bhi turn hai.
4. `open_answer` 1 ho to model ko aage bolna hai, isliye row agent block ke andar rukni chahiye. Aakhri block agent ka ho to uska end mark chhod do. Na ho, to use aam tarah band karo aur bilkul ant me agent ka mark `3` jodo.

**`talk_row(turns, default, open_answer)` likho.** `turns` pairs `(role, ids)` ki list hai, jahan `ids` 1-D integer array hai; `default` bhi 1-D integer array hai. Row 1-D integer array me return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur rows print karta hai.
