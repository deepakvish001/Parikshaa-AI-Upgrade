Wo sabse bada file format chuno jo server likh sake aur uski saari ticket machines padh sakein.

Metro station ka server har raat machines ko ek fare table bhejta hai. Update ke baad usne format 6 likha. Ek machine jo purane software par laut gayi thi use padh nahi paayi, aur ek jo store room se nikli thi wo bhi nahi. Dono ne pichhle saal ke kiraye par ticket beche.

**`choose_format(server, machines, away_days)` likho.** `server` un format numbers ki list hai jo server likh sakta hai. Har machine mein:

- `name`; `seen`, wo server se aakhri baar kitne din pehle boli thi;
- `reads`, wo formats jo uska software padh sakta hai;
- `fallback`, wo formats jo uska **pichhla** software padh sakta hai, jis par wo apne aap laut sakti hai; ya `null` agar wo hai hi nahi.

Machine us format ko **samajhti** hai jo `reads` mein hai, aur `fallback` mein bhi, jab tak wo `null` na ho. Machine **ginti mein** hai agar `seen` zyada se zyada `away_days` hai; baaki store ya repair mein hain.

Naya software har purana format padhe, ye zaroori nahi, aur kuch number chhod diye gaye. Sirf lists par bharosa karo.

**Ek dict return karo**, naam alphabetical kram mein:

- `write`: `server` ka sabse bada format jo **ginti wali har** machine samajhti hai, ya `None`;
- `held_back`: `write` se bade `server` ke har format ke liye (sabke liye agar `write` `None` hai), bada pehle, ek joda `[format, names]`, ginti wali un machines ke saath jo use nahi samajhti;
- `before_return`: wo machines jo ginti mein **nahi** hain aur `write` nahi samajhti: wapas aane se pehle unhe update chahiye. `write` `None` ho to khaali.
