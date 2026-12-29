Ek satellite me 60 switches hain, `0` se `59` tak numbered, shuru me sab **off**. `n` commands me se **saari needed commands batao**.

- Command `i` ek number `c[i]` hai: agar `c[i]` ka bit `j` `1` hai, to command switch `j` ko flip karti hai.
- Commands ka koi bhi set bheja ja sakta hai, har command zyada se zyada ek baar.
- **Reachable patterns** wo saare switch patterns hain jo aise ban sakte hain, sab off wala pattern bhi.
- Command **needed** hai agar sirf usi command ko delete karne se kam se kam ek reachable pattern banana namumkin ho jaaye.

Function `neededCommands(c)` likho (Python aur C me: `needed_commands`) jo unke numbers (1-based) badhte kram me lautaye.
