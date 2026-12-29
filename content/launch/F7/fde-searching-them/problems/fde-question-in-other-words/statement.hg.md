Ek caller poochhti hai, "Meri maa ab akeli hain, kya unhe kuch paisa mil sakta hai?" Circular mein *widow pension* likha hai, yaani koi word same nahi. Isliye helpline ka vendor har text ko **vector** bana deta hai: jin texts ka matlab ek hai, unke vectors ek hi taraf dekhte hain.

March mein vendor ne apna model badla. Circulars ke vectors dobara ban rahe hain, har raat thode, aur table aadhi purani, aadhi nayi hai. Tab se operators ko ajeeb results dikhte hain: ek model ka vector doosre model ke vector ke baare mein kuch nahi kehta, chahe dono mein values ki ginti same ho.

**`nearest(question, rows, k)` likho.** `question` ek dict hai jisme `model` aur `vec` hain. Har row ek dict hai jisme `id`, `model` aur `vec` hain. Ek dict return karo jisme:

- `redo`: un rows ki IDs jo kaam ki nahi, `rows` ke kram mein. Ye wo rows hain jinka `model` question wala nahi, jinka `vec` `null` hai (Python mein `None`), ya jinke `vec` mein sirf zeros hain;
- `hits`: kaam ki rows mein se sabse bade cosine wali `k` rows, `[id, cosine]` ke jode mein, sabse bada pehle.

`a` aur `b` ka cosine `a[i] * b[i]` ke products ka jod hai, jise `a` ki length guna `b` ki length se divide karte hain. Length squares ke jod ka square root hai. **Use `round(c, 4)` se 4 decimals tak round karo, phir compare karo**; do barabar hon to chhoti ID (text ki tarah) pehle. Negative cosine bhi ek result hai.

Agar question ke apne vector mein sirf zeros hain, to `hits` khaali hai.

Function ke aas paas ka program cases padhta hai aur tumhara dict print karta hai.
