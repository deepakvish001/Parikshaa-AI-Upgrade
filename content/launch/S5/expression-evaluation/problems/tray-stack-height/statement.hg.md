Postfix program chalte waqt stack par ek saath sabse zyada kitni values hoti hain, ya `INVALID`, ye batao.

Program characters ki line hai:

- lowercase letter ek value hai, stack ke upar jaati hai;
- `+`, `-`, `*`, `/` me se har ek upar ki do values leta hai aur ek result rakhta hai.

Program **valid** hai agar har operator ko kam se kam 2 values milein aur end me theek 1 value bache. `ab+c*` valid hai; `a+b` aur `ab` nahi.

**Har line ke liye stack par ek saath sabse zyada values ki ginti print karo, ya program valid na ho to `INVALID`.**

`slotsNeeded(s)` likho (Python aur C me: `slots_needed`) jo wo ginti, ya invalid program par `-1` lautaye.
