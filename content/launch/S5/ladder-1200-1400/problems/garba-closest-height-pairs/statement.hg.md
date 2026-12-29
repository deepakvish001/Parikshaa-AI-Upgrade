`n` students ek row me khade hain, left se right `1` se `n` tak numbered, aur student `i` ki height `h[i]` centimetre hai. Pairs aise banao:

- Abhi jo students **ek doosre ke bagal** me hain, unme **height ka fark sabse chhota** wale do lo. Barabari ho to **sabse left** wala pair.
- Wo pair row se nikal jaata hai. Row **judh** jaati hai: gap ke dono taraf wale ab padosi hain.
- Jab tak kam se kam do students bache hain, dohrao.

**Pairs ko banne ke order me print karo**, har ek do student numbers me, chhota pehle. `n` odd ho to bina partner wala student print nahi hota.

`partnerPairs(h)` function likho (Python aur C me: `partner_pairs`). Row me `10^5` students ho sakte hain, isliye har pair se pehle poori row dobara dekhna bahut slow hai.
