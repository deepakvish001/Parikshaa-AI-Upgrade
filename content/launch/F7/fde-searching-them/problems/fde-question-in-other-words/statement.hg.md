Wo `k` rows dhoondho jinke vectors question ke vector ke sabse paas hain, aur un rows ki list do jo kaam ki nahi.

Helpline har text ko **vector** bana deti hai, taaki "Meri maa ab akeli hain" se *widow pension* mil jaaye: jin texts ka matlab ek hai, unke vectors ek hi taraf dekhte hain. March mein vendor ne apna model badla, aur table aadhi purani, aadhi nayi hai. Do models ke vectors compare nahi ho sakte, chahe values ki ginti same ho.

**`nearest(question, rows, k)` likho.** `question` ek dict hai jisme `model` aur `vec` hain. Har row ek dict hai jisme `id`, `model` aur `vec` hain.

`a` aur `b` ka cosine `a[i] * b[i]` ke products ka jod hai, jise `a` ki length guna `b` ki length se divide karte hain. Length squares ke jod ka square root hai. **Use `round(c, 4)` se 4 decimals tak round karo, phir compare karo.** Negative cosine bhi ek result hai.

**Ek dict return karo jisme:**

- `redo`: un rows ki IDs jo kaam ki nahi, `rows` ke kram mein: unka `model` question wala nahi, ya unka `vec` `null` hai (Python mein `None`) ya usme sirf zeros hain;
- `hits`: kaam ki rows mein se sabse bade cosine wali `k` rows, `[id, cosine]` ke jode mein, sabse bada pehle; do barabar hon to chhoti ID (text ki tarah) pehle. Agar question ke apne vector mein sirf zeros hain, to `hits` khaali hai.
