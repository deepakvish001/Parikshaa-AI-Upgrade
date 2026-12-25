Ek lab me `n` compounds hain, number `1` se `n` tak. Ek **reaction chart** dikhata hai ki kaun sa compound kis doosre compound ko banane me lagta hai:

- do alag compounds ke beech ya to koi arrow nahi, ya theek ek arrow hai, do me se kisi ek direction me;
- har arrow par `c` catalysts me se ek likha hai;
- arrows kabhi loop nahi banate: kisi compound se arrows ke saath chalkar tum wapas usi par nahi aa sakte.

Jis compound me **koi arrow andar nahi aata** wo **raw compound** hai. Jis compound ka koi arrow hi nahi, wo bhi raw hai.

**`1` se `n` tak har `r` ke liye wo charts gino jinme theek `r` raw compounds hain, modulo `998244353`.** Do charts alag hain agar kinhi do compounds ke beech arrow, uski direction ya uska catalyst alag hai.

Function `countCharts(n, c)` likho (Python aur C me: `count_charts`) jo ye `n` numbers lautaye.
