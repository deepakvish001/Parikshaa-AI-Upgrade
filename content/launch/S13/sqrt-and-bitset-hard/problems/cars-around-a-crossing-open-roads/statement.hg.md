Ek sheher me `n` crossings aur `m` two-way roads hain. Har road do alag crossings ko jodti hai, aur koi do roads ek hi jode ko nahi jodti. Roads ke number `1` se `m` tak hain. Subah saari roads khuli hain aur kisi crossing par koi gaadi nahi khadi.

Ek ke baad ek `q` events aate hain:

- `1 v x`: crossing `v` ka signal green hota hai. `v` ki **har khuli road** par `x` nayi gaadiyan uske doosre sire wali crossing tak jaati hain aur wahin ruk jaati hain. Khud `v` par kuch nahi judta.
- `2 u`: police poochti hai ki `u` se khuli road se jude crossings par **kul** kitni gaadiyan khadi hain. Khud `u` ki gaadiyan nahi gini jaati.
- `3 i`: road `i` palatti hai: khuli road band ho jaati hai, band road phir khul jaati hai.

Gaadiyan kabhi nahi jaati: road band hone par us se aayi gaadiyan wahin rehti hain. Road khulne par uski wajah se koi gaadi nahi chalti.

**Police ke har sawaal ka jawab do.** Har jawab us waqt ki gaadiyon aur khuli roads ke baare me hai.

Function `carsAround(n, roads, events)` likho (Python aur C me: `cars_around`) jo jawab kram se lautaye.
