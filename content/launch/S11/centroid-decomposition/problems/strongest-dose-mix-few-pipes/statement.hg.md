`n` junctions `n - 1` pipes se jude hain, isliye kisi bhi do junctions ke beech theek ek raasta hai. Pipe `i` ka code `c[i]` hai, yaani ek bit mask.

Raaste ki value us par ki saari pipes ke codes ka **XOR** hai. **Run me zyada se zyada `k` pipes ho sakti hain**.

**Kisi bhi run ki sabse badi value batao.** Run kisi bhi junction se shuru aur kisi bhi junction par khatam ho sakta hai. Zero pipes wale run ki value 0 hai.

Function `strongest_mix(n, k, u, v, c)` (C++, Java aur JavaScript me: `strongestMix`) likho. Pipe `i` junctions `u[i]` aur `v[i]` ko jodti hai aur uska code `c[i]` hai.
