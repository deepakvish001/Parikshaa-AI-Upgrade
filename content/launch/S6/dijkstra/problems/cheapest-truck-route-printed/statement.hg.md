Gurmeet ko apna truck town `1` se town `n` le jaana hai. `m` two-way highways hain, har ek par toll lagta hai. Use ek route sheet chahiye: towns ki list, jis kram me wo unse guzrega.

**Sabse kam total toll wala route nikaalo.** Agar kai routes ka toll sabse kam ho, to sabse kam highways wale lo. Phir bhi ek se zyada bachein, to unhe peeche se milao: `n` se theek pehle wale town ka number sabse chhota ho; barabar ho to usse pehle wale ka, aur aise hi aage.

Function `routeSheet(n, roads)` likho (Python aur C me: `route_sheet`), jahan har road `(u, v, toll)` hai. Ye ek list lautata hai: pehle total toll, phir `1` se `n` tak route ke towns. Route na ho to khali list lautaye.
