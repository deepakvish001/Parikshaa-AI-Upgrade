**`number_sources(question, passages, limit)` likho: search ke passages se numbered sources wala prompt banao.**

University ke helper ko batana hai ki usne kaunsa passage liya. Pehle version mein ek rule do files se do baar aaya. Ek aur ke text mein footnote `[2]` tha, aur model ne use source 2 samajh liya.

Har passage ek dict hai: `id`, `title`, `page` aur `text`; sabse achha pehle aata hai.

1. Question, har title aur har text ko **saaf** karo: spaces aur line breaks ki har kataar ek space ban jaati hai, dono siron par kuch nahi bachta, `[` ki jagah `(` aur `]` ki jagah `)`.
2. Passages ko kram se dekho. Jiska saaf text khaali ho, ya kisi liye hue passage ke saaf text jaisa hi ho, use chhodo, title chahe jo ho. Baaki ko lo, jab tak `limit` na ho jaayein.
3. Liye hue passages ko 1, 2, 3, … number do.

Prompt mein ye lines hain, `\n` se judi hui, aur question se pehle ek khaali line:

```
Sources:
[1] Hostel Rules, page 14: Gates close at 9 pm.
[2] Exam Rules, page 3: Bring the hall ticket.

Question: When do the gates close?
```

**`{"prompt": prompt, "sources": ids}` return karo**; `ids` mein har source ka `id` hai, numbers ke kram mein. Ek bhi passage na liya ho to **`{"prompt": None, "sources": []}` return karo**.
