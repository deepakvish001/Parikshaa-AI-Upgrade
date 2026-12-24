Ek power grid me `n` substations aur `m` two-way lines hain, input ke order me `1` se `m` tak numbered, har ek ka ek loss. Do substations ke beech ka loss chalti lines ki kisi bhi chain ke losses ka sabse chhota jod hai.

Toofan me `q` alag lines ek ke baad ek kharab hoti hain aur kharab hi rehti hain. **Har failure ke baad do numbers batao: substations ki kitni unordered jodiyan kat gayi hain** (koi chain nahi jodti), **aur jo jodiyan abhi judi hain unke losses ka jod.**

Function `stormReport(n, lines, failed)` likho (Python aur C me: `storm_report`) jo har failure ke do numbers usi order me lautaye.
