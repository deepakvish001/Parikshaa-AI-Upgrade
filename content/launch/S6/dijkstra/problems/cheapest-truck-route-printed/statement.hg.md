**Town `1` se town `n` tak sabse kam total toll wala route nikaalo.** `m` two-way highways hain, har ek par toll lagta hai.

- Kai routes ka toll sabse kam ho to sabse kam highways wale lo.
- Phir bhi ek se zyada bachein to peeche se compare karo: `n` se theek pehle wale town ka number sabse chhota ho; barabar ho to usse pehle wale ka, aur aise hi aage.

`routeSheet(n, roads)` likho (Python aur C me: `route_sheet`), jahan har road `(u, v, toll)` hai. Ye ek list lautata hai: pehle total toll, phir `1` se `n` tak route ke towns. Route na ho to khali list lautaye.
