Ek office kiraye ki 40 kursiyan wapas karta hai. Agent ka plan: kursiyan gino, deposit wapas karo, van book karo, kursiyan bill se hatao. Deposit sabse pehle de diya gaya. Phir koi van khaali nahi thi, aur office doosre sheher chala gaya. Paisa wapas bulaya nahi ja sakta, aur kursiyan wahin padi hain.

**`safe_order(steps)` likho.** Kuch bhi chalne se pehle ye model ke plan ko zyada safe kram mein lagata hai.

`steps` plan hai, dicts ki list:

- `"name"`: har naam ek hi baar aata hai.
- `"undo"`: wo tool jo step ko wapas leta hai, ya `None` agar koi nahi le sakta.
- `"needs"`: un steps ke naam jo iske shuru hone se pehle ho jaane chahiye.

Steps ek ke baad ek chuno. Step **ready** hai jab uske saare `needs` ho chuke hon. Har baar:

1. Agar undo wale ready steps hain, to unme se pehla lo, plan ke kram mein.
2. Sirf jab aisa koi na ho, tab **bina** undo wala pehla ready step lo.

Naamon ki teen lists wala dict return karo:

- `"order"`: saare steps naye kram mein.
- `"watch"`: wo steps jo bina undo wale pehle step ke baad aate hain. Inme se koi fail hua to sab kuch wapas nahi liya ja sakta, isliye kisi insaan ko in par nazar rakhni hai.
- `"stuck"`: wo steps jo kabhi ready nahi ho sakte, plan ke kram mein. Model kabhi do aise steps likh deta hai jo ek doosre ka intezaar karte hain, ya aisa `needs` jo plan mein hai hi nahi.

Agar `stuck` khaali nahi hai, to kuch bhi nahi chalna chahiye: tab `order` aur `watch` khaali hain.
