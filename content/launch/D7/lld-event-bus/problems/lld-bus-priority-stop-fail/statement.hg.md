**`EventBus` class likho**, jo handlers ko priority se call kare, ek ko baaki sab ko rokne de, aur kisi ke fail hone par aage badhta rahe.

Interface `Handler` diya hua hai. Uska method `handle(event)` ek word leta hai aur `true` return karta hai jab matlab ho "ho gaya, mere baad ye event kisi ko nahi", aur `false` jab matlab ho "aage badho". Wo **kisi bhi tarah ka exception throw** bhi kar sakta hai. Class `Report(called, failed, stopped)` bhi di hui hai.

- `subscribe(handler, priority)` subscription ka number return karta hai: har bus mein `1`, `2`, `3` aur aage. Wahi handler dobara subscribe kar sakta hai aur use naya number milta hai.
- `cancel(id)` subscription khatam karta hai. Agar `id` kabhi diya nahi gaya ya pehle hi khatam hai, to `false` return hota hai. Number dobara istemal nahi hote.
- `publish(event)` handlers ko call karta hai, **zyada priority pehle**; barabar priority par purani subscription pehle. Wo ek `Report` return karta hai.
- `failures()` bus banne se ab tak ke saare failures ke subscription number deta hai, sabse purana pehle. Jo handler do baar fail hua wo do baar hai, aur cancel hua handler bhi list mein rehta hai.

Jo handler throw karta hai wo fail hua: bus uska number likh leta hai aur agle ko call karta hai. `publish` khud kabhi throw nahi karta. Fail hue handler ki subscription bani rehti hai.

`Report` mein `called` har call hue handler ko ginta hai, fail hue aur round rokne wale ko bhi; `failed` fail hue ginta hai; `stopped` tab `true` hai jab kisi handler ne `true` return kiya, chahe wo aakhri hi ho.

Caller `failures()` se mili list ke saath kuch bhi kar sakta hai; bus par uska asar nahi padna chahiye.
