Ek helpline din raat khuli rehti hai. Uski ghadi mein `day` minute hain, `0` se `day - 1` tak, aur aakhri minute ke baad phir 0 se shuru hoti hai. Log tay time par duty shuru karte hain. Purane plan mein minute `times[i]` par `old[i]` log shuru karte hain, naye plan mein wahan `new[i]` log chahiye. Dono plans mein kul log barabar hain, aur kaun kahan shuru kare isse farq nahi padta.

Jiska shuru hone ka time badle, use uske paise milte hain. **Der se** shuru karne ke `later` rupaye prati minute, **jaldi** shuru karne ke `earlier` rupaye prati minute. Ghadi gol hai: minute `day - 10` se minute 5 tak 15 minute der hai. Har insaan ko sasti disha mein khiskaya ja sakta hai.

**`least_shift_cost(times, old, new, day, later, earlier)` likho.** `times`, `old` aur `new` barabar length `n` ke 1-D integer arrays hain; saare times alag hain aur **kisi bhi kram** mein aate hain. Do poore numbers return karo:

1. sabse kam kul payment jo purane plan ko naya bana de;
2. sabse kam kul payment agar kisi ko midnight ke paar na le jaaya ja sake, yaani minute `day - 1` aur minute `0` ke beech ke kadam par, kisi bhi disha mein.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
