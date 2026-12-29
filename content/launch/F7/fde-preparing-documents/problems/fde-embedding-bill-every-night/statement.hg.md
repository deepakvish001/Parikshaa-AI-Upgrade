Search index ko aaj raat ke manuals ke hisaab se update karo, aur sirf un texts ke paise do jinhe naya vector chahiye.

Ek pump company har raat saare 41,000 manual parts phir se embed karti hai, jabki kam hi badle hote hain. Paise bachane wale ek script ne teen na khulne wale manuals ko deleted samjha, aur chat TR-65 ko bhool gayi.

**`update_index(index, embed, tonight, batch)` likho.**

- `tonight`: ek dict, manual ke naam se uske parts ki list tak, har part ek dict jisme `id`, `page` aur `text` hain. Jo manual nahi khula, uske liye list ki jagah `None` hai. Jo manual hata liya gaya, wo dict mein nahi hai.
- `embed(texts)` 1 se `batch` texts leta hai aur unke vectors usi kram mein lautata hai. Har text ke paise lagte hain, har call mein time.
- `mark(text)`, diya hua, fingerprint lautata hai: barabar texts ka barabar, alag texts ka alag.

`index` pichhli raat ka index hai:

- `index.rows()`: ek dict, part ki ID se `{"manual", "page", "mark"}` tak, uske text ke `mark` ke saath;
- `index.put(id, manual, page, mark, vector)` part store karta hai, naya ya purane ki jagah;
- `index.set_page(id, page)` sirf page badalta hai;
- `index.delete(id)` part ko nikaal deta hai.

**Run ke baad:**

1. Index mein aaj khule manuals ka har part hai, apne page, apne mark aur apne text ke vector ke saath.
2. Jis part ka text nahi badla wo phir se embed nahi hota; naya part hamesha hota hai, chahe kisi aur part ka text wahi ho. Page badla ho to `set_page` lo; kuch na badla ho to kuch mat likho.
3. Jo text kai parts ko chahiye wo **ek baar** bheja jaata hai. Aakhri ke alawa saari calls bhari hui hain.
4. Part tab delete hota hai jab uska manual khula aur usme part ab nahi hai, ya jab uska manual `tonight` mein nahi hai. Jo manual **khul nahi paaya** uske parts jaise hain waise rehte hain.
