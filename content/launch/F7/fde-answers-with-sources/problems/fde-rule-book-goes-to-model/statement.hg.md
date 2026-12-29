Sarvodaya University ko ek helper chahiye jo students ko uski apni rule books se jawab de. Search passages dhoondhta hai, aur language model jawab likhta hai. Model ko batana hai ki usne kaunsa passage liya, isliye prompt mein har passage ko number milta hai.

Registrar ne pehla version chala kar dekha. Ek hi rule do baar aaya, kyunki wo do files mein hai. Ek purane rule ke text mein footnote `[2]` tha, aur model ne use source 2 samajh liya.

**`number_sources(question, passages, limit)` likho.** Har passage ek dict hai: `id`, `title`, `page` aur `text`; sabse achha passage pehle aata hai.

Pehle question, har title aur har text ko ek hi tarah se **saaf** karo: spaces aur line breaks ki har kataar ek space ban jaati hai, dono siron par kuch nahi bachta, `[` ki jagah `(` aur `]` ki jagah `)`.

Phir passages ko kram se dekho:

- jiska saaf text khaali ho, use chhodo;
- jiska saaf text kisi liye hue passage ke saaf text jaisa hi ho, use chhodo, title chahe jo ho;
- baaki har ek ko lo, jab tak `limit` passages na ho jaayein.

Liye hue passages ka number 1, 2, 3, … hai, beech mein koi number nahi chhoot-ta. `{"prompt": prompt, "sources": ids}` return karo; `ids` mein source 1 ka `id`, phir source 2 ka, aur aage bhi aise hi. Prompt mein ye lines hain, `\n` se judi hui, aur question se pehle ek khaali line:

```
Sources:
[1] Hostel Rules, page 14: Gates close at 9 pm.
[2] Exam Rules, page 3: Bring the hall ticket.

Question: When do the gates close?
```

Ek bhi passage na mile to `{"prompt": None, "sources": []}` return karo: padhne ko kuch nahi hai, to model se poocha hi nahi jaata.
