**Function `debounce(fn, wait, clock)` likho.** Ye ek naya function `bell` return karta hai, jo **dabana rukne ke baad** hi bajta hai:

- `bell(name)` ek ring maangta hai. `fn(name)` sirf ek baar call hota hai, jab `bell` ki koi nayi call aaye bina `wait` milliseconds beet jaayein, aur `name` **aakhri** call wala hota hai.
- `bell.cancel()` ruki hui ring ko hata deta hai, agar koi hai.
- `bell.flush()` ruki hui ring ko abhi bajata hai, agar koi hai. Uske baad kuch bhi ruka nahi rehta.

Asli `setTimeout` use mat karo. `clock.setTimeout(f, ms)` ek id return karta hai, aur `clock.clearTimeout(id)` us timer ko hata deta hai. `debounce` se bani har ghanti apne aap mein alag chalti hai.

Tumhare function ke aas paas ka program `m` buttons mein se har ek ke liye ek ghanti banata hai aur clock aage badhata hai. Jo ring time `T` par due hai wo time `T` ke baaki har kaam se pehle hoti hai. Aakhri event ke baad clock tab tak chalta hai jab tak koi timer bacha ho.
