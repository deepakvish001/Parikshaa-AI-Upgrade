Classes `Gear` aur `FilmSet` aise likho ki gear set hone aur strike (pack) hone par line print ho, chahe beech mein kuch throw ho.

`Gear(name, broken)`:
- `broken` true ho to `<name> broke` print karo aur `runtime_error(name)` throw karo;
- warna `set <name>` print karo. Aisa gear destroy hone par `strike <name>` print karo.

`FilmSet(light, camera, actor, fail)` ke paas teen `Gear` objects hain, set hone ka order light, camera, actor (actor ka costume).
- `fail = 1`, `2` ya `3`: light, camera ya actor ka gear broken hai.
- Teeno set hone ke baad, `fail = 4` ho to constructor `check failed` print karke `runtime_error("check")` throw karta hai; warna `ready` print karta hai.
- `FilmSet` destroy hone par pehle `wrap` print hota hai, phir uska gear set karne ke **ulte** order mein strike hota hai.

Baaki likha hua hai: `t` takes mein se har ek ke liye wo `take i` print karta hai, `try` block ke andar `FilmSet` banata hai, `action` print karta hai, `fail = 5` ho to `runtime_error("rain")` throw karta hai, warna `cut`. Pakdi gayi error `stop <message>` print hoti hai, unwinding ke sab prints ke baad.
