**`1` se `n` tak har `r` ke liye theek `r` raw compounds wale reaction charts gino, modulo `998244353`.**

`n` compounds hain, `1` se `n` tak number wale. Chart dikhata hai ki kaun sa compound kise banane me lagta hai:

- do alag compounds ke beech ya koi arrow nahi, ya theek ek arrow, do me se ek direction me;
- har arrow par `c` catalysts me se ek likha hai;
- arrows kabhi loop nahi banate.

Jis compound me **koi arrow andar nahi aata** wo **raw compound** hai. Bina kisi arrow wala compound bhi raw hai.

Do charts alag hain agar kinhi do compounds ke beech arrow, uski direction ya catalyst alag ho.

`countCharts(n, c)` likho (Python aur C me: `count_charts`) jo ye `n` numbers lautaye.
