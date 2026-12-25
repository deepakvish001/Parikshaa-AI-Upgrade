Lauti hui books ek trolley par rehti hain jo `limit` units chaudi hai. Trolley ek line hai: jise sabse pehle chhua gaya tha wo book **aage**, sabse haal wali **end** mein. Har book ka code, width hoti hai, aur us par star ho sakta hai.

**Class `Trolley` likho**, `new Trolley(limit)` aur:

- `put(code, width)`: giraayi gayi books ke codes ka array return karo, jis order mein giri. `limit` se chaudi book mana hai: kuch nahi badalta aur array khali. Warna, agar book pehle se trolley par hai to pehle use utha lo (uska star rehta hai). Phir jab tak nayi book fit na ho, aage wali book lo. Uspar star ho to star hata kar use end mein rakho; nahi ho to gira do. Phir nayi book end mein rakho.
- `read(code)`: width return karo aur book ko end mein le jao, ya book na ho to `-1`.
- `star(code)`: bina hilaaye book par star lagao. `true` return karo, ya book na ho to `false`. Doosra star kuch nahi badalta.
- `codes()`: aage se end tak codes ka array return karo.

`Map` use karo: use yaad rehta hai ki keys kis order mein judi thi.
