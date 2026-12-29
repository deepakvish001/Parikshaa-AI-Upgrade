Tree ki ek cable aise kaato ki dono hisson me pump room ho aur unke total load jitne ho sake barabar hon.

- `n` joints aur `n - 1` cables hain, input kram me `1` se `n - 1` number.
- Joint `i` `load[i]` units kheenchta hai. `pump[i]` `1` hai agar wahan pump room hai, warna `0`.
- Theek ek cable hatti hai, do network bante hain.
- Cut **tabhi allowed hai jab dono me kam se kam ek pump room ho**.

**Cable number aur dono total load ka farak lautao, farak sabse chhota.** Tie me sabse chhota cable number. Koi cut allowed na ho to `-1`.

Function `bestCut(n, load, pump, u, v)` likho (Python aur C me: `best_cut`) jo cable number aur farak lautaye.
