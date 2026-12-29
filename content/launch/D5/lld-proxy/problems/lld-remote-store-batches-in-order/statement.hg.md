**`BatchedStore` class likho**, jo door ki machine par rakhe store ki jagah khadi hoti hai aur kai reads aur writes ek hi trip mein bhejti hai.

Diya hua hai:

- `Op`, ek operation, jisme `kind` (`put` ya `get`), `key` aur `value` (`get` mein khaali) hain. Wo `Op(kind, key, value)` se banta hai.
- `Remote` jisme `send(ops)` hai: ek dheemi trip. Wo list ke kram mein operations karta hai aur usi kram mein har ek ka ek jawab deta hai: `put` par `ok`; `get` par value, ya `none`. **Remote ko jo list di jaati hai use wo rakh leta hai.**
- `Later`, aisa jawab jo shayad abhi raste mein hai, jisme `ready()` aur `value()` hain.
- `Store`, tumhari class ka interface: `put`, `get`, `flush`, `waiting`.

`BatchedStore(remote, maxBatch)`:

- `put(key, value)` waiting operations mein ek `put` jodta hai.
- `get(key)` ek `Later` deta hai, jiske liye tum apni class likhte ho. Wo waiting operations mein ek `get` jodta hai, **siwaay** tab jab usi key ka `get` wait kar raha ho aur uske baad us key ka koi `put` na juda ho: tab dono usi ek operation ko share karte hain.
- Jaise hi `maxBatch` operations wait karein, method ke return hone se pehle sab ek trip mein bheje jaate hain.
- `flush()` saare waiting operations ek trip mein bhejta hai. Koi wait na kar raha ho to trip nahi hoti.
- `waiting()` waiting operations ki ginti deta hai.

`Later` tab `ready()` hai jab uska jawab aa chuka ho; ye poochhne se kuch nahi bhejta. `value()` jawab deta hai. Ready na ho to wo pehle apne store ka `flush()` karta hai. Jo value aa gayi wo kabhi nahi badalti.

Operations usi kram mein jaate hain jisme wo jode gaye. Kai stores ek remote istemal kar sakte hain; har ek ke apne waiting operations hain.
