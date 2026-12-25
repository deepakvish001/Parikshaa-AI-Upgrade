Ek film unit `t` takes shoot karti hai. Har take ko teen gear chahiye, is order mein set hote hain: light, camera aur actor ka costume. Kuch bhi fail ho sakta hai, aur jo set ho chuka hai wo wapas strike (pack) hona chahiye.

**Classes `Gear` aur `FilmSet` likho.**

`Gear(name, broken)`:
- agar `broken` true hai to ye `<name> broke` print karta hai aur `runtime_error(name)` throw karta hai;
- warna `set <name>` print karta hai. Aisa gear destroy hone par `strike <name>` print karta hai.

`FilmSet(light, camera, actor, fail)` ke paas teen `Gear` objects hain, light, camera, actor ke order mein set hote hain. `fail = 1`, `2` ya `3` ka matlab light, camera ya actor ka gear broken hai. Teeno set hone ke baad, `fail = 4` ho to constructor `check failed` print karke `runtime_error("check")` throw karta hai; warna `ready` print karta hai. `FilmSet` destroy hone par pehle `wrap` print hota hai, phir uska gear set karne ke ulte order mein strike hota hai.

Classes ke aas paas ka program likha hua hai. Har take ke liye wo `take i` print karta hai, `try` block ke andar `FilmSet` banata hai, `action` print karta hai, `fail = 5` ho to `runtime_error("rain")` throw karta hai, warna `cut` print karta hai. Pakdi gayi error `stop <message>` ke roop mein print hoti hai, unwinding ke sab prints ke baad.
