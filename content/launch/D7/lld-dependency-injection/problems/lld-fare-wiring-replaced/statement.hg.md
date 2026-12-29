**`Wiring` class likho**, jo taxi ke kiraye ke parts jodti hai, kisi bhi part ko wrap kar sakti hai, aur test ke liye ek part badal kar copy ho sakti hai.

Ye diye hue hain:

- `Fare` mein `of(km)` hai: `km` kilometre ki ride ke rupaye.
- `Parts` mein `get(name)` hai, jo ek `Fare` return karta hai.
- **Maker** ek `Parts` leta hai aur naya `Fare` return karta hai; zaroori fares wo `Parts` se maangta hai.
- **Wrapper** ek `Fare` leta hai aur uske upar bana doosra `Fare` return karta hai.

`Wiring()` khaali shuru hoti hai aur uske chaar methods hain:

- `provide(name, maker)` part ka maker set karta hai. Part ka maker pehle se hai to naya uski jagah leta hai aur part ke wrappers bane rehte hain.
- `wrap(name, wrapper)` part par wrapper jodta hai. Jo pehle juda wo sabse andar hai. Ye `provide` se pehle bhi aa sakta hai.
- `replace(name, maker)` ek **nayi** `Wiring` return karta hai: aisi copy jisme is part ka maker naya hai aur purane wrappers nahi hain. Baaki sab parts ke apne bane rehte hain. Purani wiring nahi badalti, aur baad mein ek mein hua badlav doosri mein kabhi nahi dikhta.
- `build(name)` ye part banata hai aur wrap karke return karta hai.

Ek `build` ke andar har part **zyada se zyada ek baar, aur sirf zaroorat hone par** banta aur wrap hota hai: jo bhi use maange, use wahi wrapped part milta hai. Agla `build` sab kuch naya banata hai.
