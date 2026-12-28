Ek drone upar se parking lot dekhta hai. Uska model ek mask deta hai: jahan gaadi khadi hai wahan 1, jahan zameen khaali hai wahan 0. Jo gaadiyan chhooti hain, wo milkar ek **patch** banati hain. Team ko har patch par number chahiye.

Do 1 wale pixels **padosi** hain agar unki ek side common ho. `near = 8` par wo tab bhi padosi hain jab sirf kona common ho; `near = 4` par nahi. Do 1 wale pixels ek hi patch mein hain jab ek se doosre tak 1 wale pixels par chal kar pahunch sako, hamesha padosi se padosi tak.

1. Jis patch mein `least` se **kam** pixels hain, use hata do.
2. Bache hue patches ko `1, 2, 3, ...` number do, **sabse bade se sabse chhote** tak. Do patches barabar size ke hon, to jiska pehla pixel padhne ke kram mein (pehle upar ki row, har row baayein se daayein) pehle aata hai, use chhota number milta hai.

**Tumhare starter mein poora bana hua `number_patches(mask, near, least)` hai, par wo kharaab hai.** Wo bina error ke chalta hai, aur seedhi saadi pictures sahi aati hain. Team ne do baatein dekhi:

- gaadiyon ki kuch lambi, ghoomti lines do ya zyada patches ban jaati hain, jabki wo ek hain;
- `near = 8` par sirf kone se chhooti do gaadiyan kabhi judti hain aur kabhi nahi.

**Use theek karo, ya apna likho.** `mask` `(H, W)` shape ka integer array hai. Do cheezein return karo: `(H, W)` shape ka integer array jisme har pixel ka patch number ho (khaali zameen aur hataye gaye patches ke liye 0), aur patch 1, 2, 3 vagairah ke sizes ki list. Input ko mat badalna.
