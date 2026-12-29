**`bind` use kiye bina `hardBind(fn, ctx, ...preset)` likho.** Ye ek naya function de jisme:
- seedha call, method call ya `call`, caller koi bhi ho, `fn` ko `this` = `ctx` ke saath chalaye, aur `fn` ki return value lautaye;
- is par `new` lagane par `ctx` ignore ho: ye `new fn(...)` jaisa chale. Naya object `fn` ke prototype ka ho, aur `fn` object return kare to wahi result ho;
- har haal mein `fn` ko pehle `preset` items milen, phir naye.

`hardBind` ka result dobara bind ho sakta hai. Jis function se test hota hai, `Delivery`, wo parcels ko `this` mein likhta hai; wo aur printing likhe hue hain.
