**`Enemy` aur `Spawner` classes likho**, ek game ke liye. Har wave ka ek prototype hota hai; uske dushman clones hain jinme ek chhota badlaav hota hai, aur game unhe us wave ke hisaab se ginta hai jisse wo aaye.

`Enemy(origin, health, speed)`:
- `origin()` kabhi nahi badalta. `title()` screen wala naam hai; wo origin ke barabar shuru hota hai, aur `rename(title)` use badalta hai.
- `health()`, `speed()`, `setSpeed(speed)`; `hurt(damage)` health kam karta hai, par `0` se neeche kabhi nahi.
- `clone()` naya enemy return karta hai jisme wo saari values hain jo is mein abhi hain.

`Change` interface diya hua hai: `apply(enemy)` ek enemy ko badalta hai. Program ke paas iski apni classes hain.

`Spawner()` bina kisi wave ke shuru hota hai:
- `addWave(prototype)` `prototype.origin()` naam ki wave shuru karta hai aur `true` return karta hai. Wo wave pehle se ho to kuch nahi badalta aur `false` return hota hai. Caller baad mein apna object badalta hai; wave ko iska pata nahi chalna chahiye.
- `spawn(origin, change)` wave ke prototype ka clone banata hai, badlaav **clone par** lagata hai aur use return karta hai. Wave pata na ho: `null`.
- `split(enemy)` isi spawner ke enemy ka clone return karta hai jaisa wo abhi hai, chot ke saath. Health `0` wala enemy split nahi ho sakta: `null`.
- `made(origin)`: is origin ke liye `spawn` aur `split` ne kitne enemies return kiye.
- `alive(origin)`: unme se kitnon ki health is waqt `0` se upar hai.

Prototypes kabhi nahi gine jaate. Anjaan origin ki ginti `0` hai. Python mein methods `set_speed` aur `add_wave` hain, aur `null` ka matlab `None` hai.
