Unit test ke baad Iyer ma'am apni class ki answer copies ek dher me rakhti hain, ek tag se bandhi hui. Har copy sirf itna jaanti hai ki uske **theek neeche** kaun si copy hai. Copies `1` se `n` tak label ki tarah numbered hain; dher unhe kisi bhi label kram me rakh sakta hai.

`h` sabse upar wali copy hai. Har copy `i` ke liye, `next[i]` `i` ke theek neeche wali copy hai, ya `0` agar `i` aakhri hai. Copy `i` ke 100 me se `marks[i]` marks hain.

Parent-teacher meeting se pehle wo har us copy ko dobara jaanchna chahti hain jiske marks **`x` se kam** hain. Wo un copies ko dher ke upar le aati hain, unka purana kram rakhte hue, aur baaki saari copies unke neeche chhod deti hain, wo bhi purane kram me.

**Har dher ke liye, naye kram me copy numbers print karo, upar se.**

Ek function `partitionCopies(marks, nxt, head, x)` likho (Python aur C me: `partition_copies`) jo naya dher **sirf `next` links badal kar** banaye, `O(1)` extra memory ke saath (kuch variables, ya do-ek khaali array slots), aur naye dher ki sabse upar wali copy lautaye. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** Theek `x` marks wali copy `x` se kam **nahi** hai. Aur upar wali copy badal sakti hai: agar purani upar wali copy `x` se kam nahi par uske neeche ki koi copy hai, to koi doosri copy upar aa jaati hai.
