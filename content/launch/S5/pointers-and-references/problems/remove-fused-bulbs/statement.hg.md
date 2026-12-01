Gokul Society me Diwali par har balcony ko bulbs ki ek string milti hai. Ek string ke bulbs `1` se `n` tak numbered hain, aur har bulb ka ek colour code hai `1` se `100` tak. Numbers sirf labels hain: string kisi bhi kram me ho sakti hai.

String links ki ek chain hai. `h` plug ke paas wala bulb hai. Har bulb `i` ke liye, `next[i]` wo bulb hai jo wire par bulb `i` ke theek baad aata hai, ya `0` agar bulb `i` aakhri hai.

Society ke electrician Ravi bhaiya ko pata chalta hai ki ek batch kharab tha: colour `v` ka har bulb fuse hai. Wo har aise bulb ko kaat kar nikaalte hain aur uske aas-paas wire jod dete hain, taaki bache bulbs apna kram rakhein.

**Har string ke liye, bache hue bulbs ke numbers plug se end tak print karo. Agar koi bulb nahi bacha, to `EMPTY` print karo.**

Ek function `removeAll(col, nxt, head, v)` likho (Python aur C me: `remove_all`) jo colour `v` ke har bulb ko chain se alag kare aur bacha hua pehla bulb lautaye, ya `0` agar koi nahi bacha. Tum pointers ya references se asli nodes bana sakte ho, ya arrays par waise hi kaam kar sakte ho jaise input deta hai; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Plug ke paas wala bulb bhi fuse ho sakta hai, aur uske baad wala bhi, aur aage bhi. Tab string ka pehla bulb badal jaata hai. Pehle bulb ke aage rakha ek **dummy** bulb is case ko baaki har case jaisa bana deta hai.
