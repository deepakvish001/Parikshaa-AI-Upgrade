**`Pad` class likho**, ek drawing pad jo apni picture ka snapshot de sake aur baad mein us par wapas ja sake.

`Snapshot` interface diya hua hai. Usme ek method hai, `title()`. Pad ke bahar koi bhi snapshot se isse zyada nahi jaan sakta. Uske peeche ki class tum likhte ho.

- `Pad()` khaali picture se shuru hota hai.
- `draw(shape, color)` picture ke upar ek naya shape rakhta hai.
- `recolor(place, color)` `place` wale shape ko naya colour deta hai. Sabse pehle bane shape ka place `1` hai. Aisa place na ho to `false` return karta hai aur kuch nahi badalta, warna `true`.
- `picture()` `shape:color` wale texts ki list deta hai, banne ke kram mein.
- `save(title)` abhi ki picture ka `Snapshot` return karta hai. Uska `title()` wahi diya hua title hai.
- `restore(snapshot)` picture ko waisa kar deta hai jaisi us `save` par thi, aur `true` return karta hai.

`restore` **sirf wahi snapshot leta hai jo isi pad ne banaya**. Doosre pad ka ho, ya `Snapshot` implement karne wali koi aur class ho, to `false` return karta hai aur picture waisi hi rehti hai.

Snapshot kabhi nahi badalta: baad mein kuch bhi draw ya recolor ho, `restore` se pehle ya baad, use baar baar restore karne par wahi result milta hai.

Snapshots program rakhta hai; pad ko unki list nahi chahiye. Program ke paas do pads aur apni ek `Snapshot` class bhi hai.
