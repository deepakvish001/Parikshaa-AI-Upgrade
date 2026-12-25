Post office mein ek parcel counters ki line se guzarta hai. Har counter ek middleware `(ctx, next)` hai: wo baaki se pehle kaam kar sakta hai, `next()` call karke baaki ko chalne de sakta hai, uske baad kaam kar sakta hai, ya `next()` call kiye bina khud jawab de sakta hai.

**`compose(middlewares)` likho.** Wo ek function `run(ctx)` return karta hai jo promise return karta hai.

- `run(ctx)` pehla middleware call karta hai. Middleware `i` ko mila `next` middleware `i + 1` ko usi `ctx` ke saath chalata hai.
- `next()` us cheez ka promise return karta hai jo agla middleware return kare (ya jisse uska promise resolve ho). `run` ka promise pehle wale ke liye yahi karta hai.
- Aakhri middleware ke baad `next()`, aur bina middleware ka `run`, `ctx.value` par resolve hote hain.
- Middleware plain function ya `async` ho sakta hai. Wo throw kare to use call karne wala promise reject hota hai; `run` aur `next` kabhi turant throw nahi karte.
- Ek run mein middleware apna `next` sirf ek baar call kar sakta hai. Doosri call ko rejected promise dena hai aur kuch nahi chalana.
- Wahi `run` kai parcels ke liye use hota hai, **sab ek saath**. Wo ek doosre ko disturb na karein.

Counters likhe hue hain. Har ek diary `ctx.log` mein notes likhta hai.
