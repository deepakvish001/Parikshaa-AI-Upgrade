Nagpur ki ek lambi road par ek line me `n` signals hain. Har signal red (`R`), green (`G`) ya yellow (`Y`) dikhata hai. Minute `0` par unki lights di gayi hain.

Signal apne aap nahi badalta. Use sirf control room ghuma sakta hai. Ek **step** light ko is order me badalta hai: red se green, green se yellow, yellow se red.

`q` events hain, time ke order me:

- `1 t l r k`: minute `t` par `l` se `r` tak ka har signal ek saath `k` steps leta hai.
- `2 t l r`: signals `l` se `r` ke baare me ek sawaal.

Sawaal ke sirf signals `l` se `r` ko dekho. **Green wave** paas-paas ke green signals ka wo group hai jise `l..r` ke andar aur lamba nahi kar sakte. `l..r` ke bahar ke signals ka koi role nahi, chahe wo bhi green hon.

**Har sawaal ke liye minute `0` se minute `t` tak ke time par `l..r` ki green waves ki ginti jodo.** Agar 5 minute tak 3 waves hain, to isse 15 milta hai. Minute `t` ka turn lights ko minute `t` se aage badalta hai, isliye ek hi minute ke events ke beech koi time nahi hota.

Function `greenWaves(lights, events)` likho (Python aur C me: `green_waves`) jo jawab sawaalon ke order me lautaye.
