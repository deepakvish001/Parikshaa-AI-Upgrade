Range me wo jagah gino jahan voltage badhta hai.

- Line me `n` poles hain, pole `1` substation ke paas. Har ek par voltage meter.
- Poles `j` aur `j+1` ke beech ka span **wrong** hai agar `j+1` ki reading `j` se strictly badi ho.

`q` messages hain:

- `1 i x`: pole `i` ka meter ab `x` dikhata hai.
- `2 l r`: wo wrong spans gino jinke dono poles `l..r` me hain.

**Har type 2 message ka jawab do.** Function `risingJoints(n, volt, ops)` likho (Python aur C me: `rising_joints`) jo ye counts kram me lautaye.
