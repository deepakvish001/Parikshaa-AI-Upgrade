Director aksar bolta hai "ek aur, bilkul waisa hi". Tab camera function ko dobara **usi tarah call** hona chahiye jaise pehle hua tha, purana jawab lautana kaafi nahi.

**Function `remember(fn)` likho.** Ye ek function `wrapped` return karta hai.

- `wrapped(...)` `fn` ko usi `this` aur theek unhi arguments (ginti bhi wahi) ke saath call karta hai, `fn` ka result return karta hai aur ye call yaad rakhta hai.
- `wrapped.again()` **is `wrapped` ki aakhri call** ke `this` aur arguments ke saath `fn` ko phir call karta hai aur naya result deta hai. `again` kis par call hua, isse farak nahi padta. Agar `wrapped` kabhi call nahi hua, to ye `NOTHING` return karta hai.

Program ka function `roll(scene, stamp = ++clock, ...extras)` hai. Ye apne `this` ka naam (ya `nobody`), scene, stamp, mile hue arguments ki ginti aur extras return karta hai. Program `roll` ko do baar wrap karta hai, recorder 0 aur 1, aur dono actors A aur B dono recorders use karte hain.
