Godavari Girls Hostel me Diwali hai, aur decoration team balcony ke saath rang-birange bulbs ki ek lambi string laga rahi hai. `n` bulbs hain jinke numbers `1` se `n` tak hain. `h` plug wale sire ka bulb hai, aur har bulb `i` ke liye, `next[i]` taar par bulb `i` ke baad wala bulb hai, ya `0` agar bulb `i` aakhri hai.

Team ki leader Meenal ek pattern chahti hai. Plug wale sire se ginte hue, wo string ko `k` bulbs ke groups me kaat-ti hai. Phir wo group dar group chalti hai: **group 1 palat-ta hai** (uske bulbs ulte kram me aate hain), **group 2 waisa hi rehta hai**, **group 3 palat-ta hai**, group 4 waisa hi rehta hai, aur aise hi. Groups apni jagah rakhte hain.

Aakhri group me **`k` se kam bulbs** ho sakte hain. Wo phir bhi **apni baari maanta hai**: agar wo odd number wala group hai, to palat-ta hai; agar even number wala hai, to waisa hi rehta hai.

Jaise, agar string `6 2 8 1 4 7 3 5` hai aur `k = 3`, to groups `6 2 8`, `1 4 7` aur `3 5` hain. Nayi string `8 2 6 1 4 7 5 3` hai.

Tumhe kai strings milti hain. **Har ek ke liye bulb numbers naye kram me, plug wale sire se, print karo.**

Ek function `flipAlternate(nxt, head, k)` likho (Python aur C me: `flip_alternate`) jo links badal kar string ko naye kram me laaye, aur plug wale sire ka naya bulb lautaye. Nayi list mat banao: links badlo. Tum pointers ya references ke saath asli nodes bana sakte ho, ya array `nxt` jaise input deta hai waise use kar sakte ho, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Strings me `10^5` bulbs ho sakte hain aur `k` bada ho sakta hai. Har bulb ko sirf kuch hi baar chhoona chahiye.
