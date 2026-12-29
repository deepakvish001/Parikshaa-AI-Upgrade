Har raat station ka server apni saari ticket machines ko ek fare table bhejta hai, sabke liye ek hi format mein. Update ke baad server ne format 6 likha. Do machines use padh nahi paayi aur din bhar pichhle saal ke kiraye par ticket bechti rahi: ek bijli jaane ke baad apne aap purane software par laut gayi thi, aur ek abhi abhi store room se nikli thi.

**`choose_format(server, machines, away_days)` likho.** `server` un format numbers ki list hai jo server likh sakta hai. Har machine ek dict hai:

- `name`; `seen`, wo server se aakhri baar kitne din pehle boli thi;
- `reads`, wo formats jo uska software padh sakta hai;
- `fallback`, wo formats jo uska **pichhla** software padh sakta hai, jis par wo naya wala start na hone par apne aap laut jaati hai; ya `null` agar pichhla software hai hi nahi.

Machine kisi format ko **samajhti** hai agar wo `reads` mein hai, aur `fallback` mein bhi, jab tak wo `null` na ho. Machine **ginti mein** hai agar `seen` zyada se zyada `away_days` hai. Baaki store ya repair mein hain.

Naya software har purana format padh le, ye zaroori nahi: kuch hata diye gaye, aur kuch number chhod diye gaye. Sirf lists par bharosa karo.

Ek dict return karo:

- `write`: `server` ka sabse bada format jo **ginti wali har** machine samajhti hai, ya `None`;
- `held_back`: `write` se bade `server` ke har format ke liye (sabke liye agar `write` `None` hai), bada pehle, ek joda `[format, names]`, ginti wali un machines ke saath jo use nahi samajhti;
- `before_return`: un machines ke naam jo ginti mein **nahi** hain aur `write` nahi samajhti; unhe wapas lagane se pehle update karna hoga. `write` `None` ho to ye khaali hai.

Naam alphabetical kram mein hain.
