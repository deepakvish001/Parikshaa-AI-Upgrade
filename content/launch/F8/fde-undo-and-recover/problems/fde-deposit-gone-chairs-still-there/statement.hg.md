Agent ke plan ke steps ko zyada safe kram mein lagao: jo wapas nahi liya ja sakta wo jitna ho sake baad mein chale.

Ek office kiraye ki kursiyan wapas karta hai. Agent ne deposit sabse pehle wapas kar diya. Phir koi van khaali nahi thi, aur kursiyan wahin hain.

**`safe_order(steps)` likho.** `steps` plan hai, dicts ki list:

- `"name"`: har naam ek hi baar aata hai.
- `"undo"`: wo tool jo step ko wapas leta hai, ya `None` agar koi nahi le sakta.
- `"needs"`: un steps ke naam jo iske shuru hone se pehle ho jaane chahiye.

Steps ek ke baad ek chuno. Step **ready** hai jab uske saare `needs` ho chuke hon. Har baar:

1. Agar undo wale ready steps hain, to unme se pehla lo, plan ke kram mein.
2. Sirf jab aisa koi na ho, tab **bina** undo wala pehla ready step lo.

**Naamon ki teen lists wala dict return karo:**

- `"order"`: saare steps naye kram mein.
- `"watch"`: wo steps jo bina undo wale pehle step ke baad aate hain. Inme se koi fail ho to insaan ko dekhna padega.
- `"stuck"`: wo steps jo kabhi ready nahi ho sakte, plan ke kram mein. Do steps ek doosre ka intezaar kar sakte hain, ya koi `needs` plan mein ho hi na.

Agar `stuck` khaali nahi hai, to kuch bhi nahi chalna chahiye: tab `order` aur `watch` khaali hain.
