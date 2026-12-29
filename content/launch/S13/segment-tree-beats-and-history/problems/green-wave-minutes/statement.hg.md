**Har sawaal ke liye minute `0` se `t` tak ke time par `l..r` ki green waves ki ginti jodo.** `n` signals red (`R`), green (`G`) ya yellow (`Y`) dikhate hain, minute `0` par diye gaye.

Ek **step**: red se green, green se yellow, yellow se red. `q` events time order me:

- `1 t l r k`: minute `t` par signals `l` se `r` ek saath `k` steps lete hain.
- `2 t l r`: sawaal.

**Green wave** paas-paas ke green signals ka group hai jo `l..r` ke andar aur lamba na ho sake; bahar ke signals ka role nahi.

3 waves 5 minute tak rahein to 15. Minute `t` ka turn `t` se aage lagta hai, to ek minute ke events ke beech koi time nahi.

`greenWaves(lights, events)` likho (Python aur C me: `green_waves`) jo order me jawab lautaye.
