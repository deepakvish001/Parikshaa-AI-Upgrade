Ek fertigation network me `n` junctions hain jo `n - 1` pipes se jude hain, isliye kisi bhi do junctions ke beech theek ek raasta hai. Pipe `i` par ek dosing valve hai jiska code `c[i]` hai, yaani nutrient switches ka bit mask.

Jab paani ek raaste par chalta hai, to us par ki har pipe apne code wale switches ko **palat** deti hai. To aakhri mix raaste ki saari pipes ke codes ka **XOR** hai. Bada number matlab tez mix.

Lambe run me fertiliser neeche baith jaata hai, isliye **run me zyada se zyada `k` pipes ho sakti hain**.

**Kisi bhi run ki sabse badi mix value batao.** Run kisi bhi junction se shuru aur kisi bhi junction par khatam ho sakta hai. Zero pipes wale run ki value 0 hai.

Function `strongest_mix(n, k, u, v, c)` (C++, Java aur JavaScript me: `strongestMix`) likho. Pipe `i` junctions `u[i]` aur `v[i]` ko jodti hai aur uska code `c[i]` hai.
