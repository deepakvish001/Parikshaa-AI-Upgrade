Agent delivery `R-88` padhta hai: chauthi manzil, lift nahi. Model aadha minute sochta hai aur tay karta hai: do helper kaafi hain. Isi aadhe minute mein customer ka phone aata hai, aur front desk par Lata manzil ko nau kar deti hai. Phir agent apne do helper save karta hai. Shaam ko do aadmi ek almari lekar nau manzil ki seedhiyon ke saamne khade hain.

**`save_change(desk, order, seen, change)` likho.** Ye agent ka faisla save karta hai, par tabhi jab baatein ab bhi wahi hon jin par faisla hua tha.

- `seen`: wo fields jo agent ne padhe aur istemaal kiye, un values ke saath jo usne dekhi. `None` ka matlab field tha hi nahi.
- `change`: wo fields jo wo likhna chahta hai, kam se kam ek.
- `desk.get(order)` `{"version": 7, "fields": {...}}` lautata hai. Koi bhi save kare, version ek badh jaata hai.
- `desk.save(order, version, change)` `change` ke fields likhta hai aur baaki ko nahi chhuta. Ye `True` lautata hai, ya `False` agar `version` ab sabse naya nahi hai; tab kuch nahi likha gaya.

Record lo aur use **isi kram mein** dekho:

1. `change` ke saare fields mein pehle se yahi values hain: `{"result": "already", "now": {}}` return karo aur save mat karo.
2. `seen` ke kuch fields ki value ab alag hai: `{"result": "look again", "now": {...}}` return karo, theek inhi fields ki abhi ki values ke saath. Jo field hai hi nahi uske liye `None` do. Agent ko dobara sochna hai.
3. Warna save karo. `True`: `{"result": "saved", "now": {}}` return karo. `False`: koi ek pal pehle pahunch gaya. Naye `get` se dobara shuru karo.

Teesre `False` ke baad `{"result": "busy", "now": {}}` ke saath chhod do. Jo field `seen` mein nahi hai, jaise phone number, uske badalne se faisle par asar nahi padta.
