**`EventBus` class likho**, jo har event ko uske type ke aur us se upar ke har type ke handlers tak pahunchaye.

`Event` (jisme `type` aur `text` hain) aur interface `Handler` (ek method, `handle(event)`) diye hue hain.

- `addType(name, parent)` `parent` ke neeche naya type banata hai; parent `"-"` ka matlab hai ki uske upar kuch nahi. Agar `name` pehle se type hai ya `parent` abhi type nahi hai, to `false` return hota hai aur kuch nahi badalta.
- `subscribe(type, handler)` subscription ka number return karta hai: har bus mein `1`, `2`, `3` aur aage. Anjaan type par `0` milta hai aur koi number kharch nahi hota.
- `unsubscribe(id)` subscription khatam karta hai. Agar `id` kabhi diya nahi gaya ya pehle hi khatam hai, to `false` return hota hai.
- `publish(event)` handlers ko call karta hai aur batata hai kitno ko call kiya, ya `-1` jab event ka type anjaan ho.

`publish` ke niyam:

- Pehle event ke apne type ke handlers, phir uske parent ke, phir parent ke parent ke, sabse upar tak. Ek type ke andar purani subscription pehle.
- Ek handler object ek event ke liye **ek hi baar** call hota hai, apni pehli jagah par, chahe usne kai baar ya in mein se kai types par subscribe kiya ho.
- Handler `handle` ke andar apni subscription khatam kar sakta hai. Event kis kis ko milega, ye pehle handler ke call hone se pehle tay ho jaata hai.

Do bus ek doosre ke baare mein kuch nahi jaante. Python mein pehla method `add_type` hai.
