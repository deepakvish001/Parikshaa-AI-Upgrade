Ek school app har bachche ko ek **energy meter** deta hai. School aana, sports aur homework points jodte hain; chhoota hua din points ghatata hai. Meter `0` se `cap` tak jaata hai, aur iske bahar kabhi kuch nahi dikha sakta.

Har shaam app har bachche ke liye ye karta hai:

$$\text{energy}_{today} = \min(\text{cap}, \max(0, \text{energy}_{yesterday} + \text{change}_{today}))$$

Shabdon mein: aaj ka change **kal meter par jo dikha tha** usme jodo. Result 0 se neeche ho to meter 0 dikhata hai. `cap` se upar ho to meter `cap` dikhata hai. Jo kat gaya wo hamesha ke liye gaya: kal ka din usi se shuru hota hai jo meter dikha raha hai.

**`energy_table(start, change, cap)` likho.** `start` ka shape `(n,)` hai: pehle din se pehle `n` bachchon ke meter. `change` ka shape `(T, n)` hai: `T` dinon mein se har din ki ek row, har bachche ka ek column. Shape `(T, n)` ka array return karo: row `d` mein wo hai jo din `d` ki shaam ko saare meters dikhate hain.

`start` ya `change` ko mat badalna: function ke aas paas ka program call ke baad inhe check karta hai aur alag hone par `inputs changed` print karta hai. Wahi program cases padhta hai aur aapki table print karta hai.
