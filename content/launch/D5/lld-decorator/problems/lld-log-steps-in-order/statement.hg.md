**`Tagged`, `Numbered`, `Short`, `Skipping` aur `LogPlan` classes likho**, taaki steps ki list se ek aisa log bane jisme list ka pehla step text par sabse pehle kaam kare.

`Log` interface diya hua hai. Usme ek method hai, `write(text)`, jo kuch return nahi karta. Pehli chaar classes mein har ek ek `Log` hai jo doosre `Log` ke aage khada hai, jiska naam `next` hai:

- `Tagged(next, tag)` `next` ko `tag:text` likhta hai: tag `shop` aur text `open` ke liye ye `shop:open` hai.
- `Numbered(next)` apne pehle text ke liye `next` ko `1.text` likhta hai, doosre ke liye `2.text`, aur aise hi aage. Har `Numbered` apni ginti khud karta hai, aur sirf wahi texts ginta hai jo us tak pahunche.
- `Short(next, limit)` text ke pehle `limit` characters likhta hai; chhota text poora rehta hai.
- `Skipping(next, word)` text ko bina badle likhta hai, par jab use mile text mein kahin bhi `word` ho to kuch nahi likhta.

Ek **step** agla log leta hai aur uske aage khada naya log return karta hai. Java mein ye diya hua interface `Step` hai jisme `Log around(Log next)` hai, baaki languages mein ek seedha function.

`LogPlan()` khaali shuru hota hai:

- `add(step)` plan ke ant mein ek step rakhta hai.
- `build(screen)` ek log return karta hai jo `screen` log par khatam hota hai. Usme likha text steps se **usi kram mein guzarta hai jisme wo jode gaye**. Khaali plan `screen` hi deta hai.

`build` kai baar call ho sakta hai, aur steps jodne ke baad bhi. Har call us waqt ka plan leta hai aur har step ko ek baar call karta hai, isliye uske log ke numbers naye hain. Pehle bane logs nahi badalte.

Program apna ek step bhi jodta hai, `Twice`, jo har text do baar likhta hai.
