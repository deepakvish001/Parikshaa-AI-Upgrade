**Function `transform` aur classes `Server` aur `Phone` likho, taaki kai phones par ek saath type kiya gaya notice ant me un sab par ek hi text bane.**

Ek badlaav `(phone, kind, pos, text)` tuple hai. `phone` uske phone ka number hai. Positions 0 se ginte hain.

- `"ins"` `text` ko `pos` wale letter se pehle rakhta hai, ya ant me jab `pos` lambai ke barabar ho.
- `"del"` `pos` wala ek letter hatata hai; `text` `""` hai.
- `"none"` kuch nahi karta; `pos` 0 hai aur `text` `""` hai.

**`transform(a, b)`**: do alag phones ne `a` aur `b` ek hi text par banaye. `a` ko aise badal kar lautao ki wo us text par sahi lage jisme `b` pehle hi lag chuka hai. Uska matlab wahi jagah ya wahi letter rehta hai: `b` ne usse pehle text rakha ho to `pos` us text ki lambai jitna badhta hai, aur `b` ne usse pehle ka letter hataya ho to 1 ghatta hai.

- Dono ek hi `pos` par insert karein: chhote number wale phone ka text pehle aata hai.
- Insert aur delete ek hi `pos` par hon, jaise `xyz` me 1 par: insert 1 par hi rehta hai, delete apne `y` ke saath aage khisakta hai.
- Dono ek hi letter delete karein: `a` `"none"` ban jaata hai, apne hi phone number ke saath.
- `a` ya `b` `"none"` ho: `a` ko waisa hi lautao.

**`Server(text)`** notice ko `self.text` me rakhta hai.

- `place(seen, change)`: phone ne `change` tab banaya jab usne rakhe gaye badlaavon me se sirf pehle `seen` dekhe the. Uske baad rakhe gaye har badlaav ke hisaab se, ek ek karke, use transform karo, phir lagao, aur jis roop me rakha gaya wahi lautao, `"none"` bhi.

**`Phone(number, text)`** apni screen ka text `self.text` me rakhta hai.

- `local(change)`: teacher ne ye badlaav screen ke text par kiya. Use turant dikhao. Server se wapas aane tak wo intezaar me rehta hai.
- `next()`: sabse purane intezaar karte badlaav ke liye `(seen, change)` lautao, chahe wo `"none"` ho. `None` lautao agar kuch intezaar me nahi, ya bheja hua badlaav abhi wapas nahi aaya. `seen` yahan pahunche hue rakhe gaye badlaavon ki ginti hai, apne bhi; `change` theek us text par lagna chahiye jo inhi se banta hai.
- `arrived(change)`: agla rakha gaya badlaav aata hai. Isi phone ka ho to uska intezaar khatam, aur screen waisi hi rehti hai. Kisi aur phone ka ho, to screen me saare intezaar karte badlaav pehle se lage hue hain. Unhe purane se naye kram me lo. Har kadam par aane wale badlaav aur us intezaar karte badlaav, dono ko ek doosre ke hisaab se transform karo, dono ka is kadam se pehle wala roop lekar. Ant me jo aane wala badlaav bana, use screen par dikhao.

**Java, C++ aur JavaScript me.**

- Ek change Java aur C++ me `Change` hai, aur JavaScript me object `{ phone, kind, pos, text }`; chaaron naam wahi hain. `self.text` ka matlab field `text` hai.
- `next()` Java aur C++ me `Message` lautata hai jisme `seen` aur `change` hain, aur JavaScript me `{ seen, change }`. `None` ki jagah `null` lautao, C++ me `nullopt`.
- Java me `apply` aur `transform` class `Changes` ke andar hain: `Changes.apply(text, change)` likho.
- `transform` naya change lautata hai aur `a` aur `b` ko waisa hi chhodta hai: doosre phones ko bhi wahi milte hain.
