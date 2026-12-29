`1` se `n` tak har `k` ke liye, `k` police stations me labs aise rakho ki total damage sabse kam ho.

- `n` stations `m` two-way roads se jude hain, aur kisi bhi do ke beech ja sakte hain. Road `j`, `a[j]` aur `b[j]` ko jodti hai aur uski **garmi** `w[j]` hai. Do stations ke beech kai roads ho sakti hain, aur koi road wahin laut bhi sakti hai.
- Har station ek sample kisi bhi raaste se kisi lab ko bhejta hai. Sample ka damage raaste ki **sabse garam ek road** ki garmi hai; lambai se farak nahi padta.
- Isliye har station wo lab aur raasta chunta hai jisse ye damage sabse kam ho. Jis station me khud lab hai uska damage `0` hai.

Har `k` ka chunaav alag hai.

Function `labDamage(n, a, b, w)` likho (Python aur C me: `lab_damage`). **`k = 1` se `n` ke liye `n` sabse chhote total damage return karo.**
