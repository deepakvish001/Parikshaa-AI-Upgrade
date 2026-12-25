Ek parcel ka charge `x` rupees se shuru hota hai. Use `n` counters mein se har ek par **ek baar** jaana hai. `m` aur `p` wala counter charge ko `charge * m + p` bana deta hai. Counters ka order tum chunte ho.

**Aakhri charge jitna ho sake kam rakho.**

**`best_order(x, counters)` likho.** `counters` tuples `(name, m, p)` ki list hai. Ek pair return karo: jis order mein counters gaye unke names ki list, aur aakhri charge exact poore number mein. Agar kai orders se sabse kam charge aata hai, to wo return karo jiski names ki list pehle aati hai (pehle names compare karo, phir doosre, aur aise hi).

Function ke aas paas ka program input padhta hai aur pair print karta hai.
