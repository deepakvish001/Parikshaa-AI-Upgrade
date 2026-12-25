Ek satellite me 60 switches hain, `0` se `59` tak numbered, aur shuru me sab **off** hain. Ground station ke paas `n` commands hain. Command `i` ek number `c[i]` hai: agar `c[i]` ka bit `j` `1` hai, to command switch `j` ko flip karti hai.

Station apni commands ka koi bhi set bhej sakta hai, har command zyada se zyada ek baar. **Reachable patterns** wo saare switch patterns hain jo aise ban sakte hain, sab off wala pattern bhi.

Station apni table saaf karna chahta hai. Command **needed** hai agar sirf usi command ko delete karne se kam se kam ek reachable pattern banana namumkin ho jaaye.

**Saari needed commands batao.**

Function `neededCommands(c)` likho (Python aur C me: `needed_commands`) jo unke numbers (1-based) badhte kram me lautaye.
