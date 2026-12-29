**Class `Cards` likho**: wo patient cards ko merge karti hai aur koi bhi merge baad mein undo kar sakti hai, bina kuch khoye.

Opticians ki ek chain ne do behnon ka ek card bana diya. Kai mahine baad merge undo karna hai, par tab tak nayi visits, naya phone number aur doosre merges aa chuke hain.

Card mein ek number, fields `name`, `phone` aur `power` (text ya `None`), aur visits hain. Merge ek card ko doosre ke **andar** daalta hai. Jo card kisi ke andar nahi hai wo **living** hai. Kisi **number ka** living card wo card khud hai, ya wo living card jiske andar wo hai, kitni bhi gehrai par.

- `add(number, fields)`: naya card; `fields` teeno fields ka dict hai.
- `visit(number, note)`: nayi visit. Wo theek isi number wale card ki hai, chahe wo card kisi aur ke andar ho.
- `set(number, field, value)`: value ko is number ke **living** card par likhta hai. Wo wahin rehti hai, baad mein kuch bhi undo ho.
- `merge(keep, gone)`: `gone` ke living card ko `keep` ke living card ke andar daalta hai. Merge ka number **return karta hai**: 1, 2, 3, … Dono ka living card ek hi ho to kuch nahi hota, `None` lautta hai, aur merge number kharch nahi hota.
- `show(number)`: living card ko dict ki tarah **return karta hai**, jisme `number`, teeno fields aur `visits` hain.
  - Field card ki apni value hai. Wo `None` ho to un cards ko dekho jo **seedhe** iske andar daale gaye, merges ke kram se, har ek ko isi rule se, aur pehli value lo jo `None` nahi hai.
  - `visits` mein is card ke aur iske andar ke saare cards ke notes hain, kitni bhi gehrai tak, jis kram se likhe gaye.
- `undo(merge)`: is merge wale card ko phir bahar nikaalta hai. Wo phir living hai aur apne andar ke saare cards saath rakhta hai. Baaki sab waisa hi rehta hai. Wo notes **return karta hai** jo **is merge ke baad** us card ke number par likhe gaye jiske andar use daala gaya tha: kisi ko poochhna hoga ki wo kiske hain. Aisa merge hua hi na ho, ya pehle undo ho chuka ho, to `None` lautta hai.
