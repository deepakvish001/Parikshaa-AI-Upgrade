**`0` se `n - 1` tak har `k` ke liye theek `k` steel pipes use karke saare `n` plots jodne ka sabse sasta tareeka batao.**

`m` pipes mumkin hain. Pipe `i` plots `u_i` aur `v_i` ko jodta hai, `c_i` rupaye ka hai, aur plastic (`s_i = 0`) ya steel (`s_i = 1`) ka hai. Do plots ke beech kai pipes ho sakte hain. Saare mumkin pipes milkar saare plots jod dete hain.

**Plan** theek `n - 1` pipes ka chunav hai jo saare plots jod de. Agar theek `k` steel pipes wala plan nahi hai, to us `k` ka jawab `-1` hai.

`leastCosts(n, pipes)` likho (Python aur C me: `least_costs`) jo `n` jawab lautaye.
