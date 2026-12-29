Agent ka faisla save karo, par tabhi jab wo facts ab bhi wahi hon jin par faisla hua tha.

Agent ne delivery `R-88` padhi: chauthi manzil, do helper. Jab wo soch raha tha, front desk ne manzil ko nau kar diya, aur agent ne phir bhi do helper save kar diye.

**`save_change(desk, order, seen, change)` likho.**

- `seen`: wo fields jo agent ne padhe aur istemaal kiye, un values ke saath jo usne dekhi. `None` ka matlab field tha hi nahi.
- `change`: wo fields jo wo likhna chahta hai, kam se kam ek.
- `desk.get(order)` `{"version": 7, "fields": {...}}` lautata hai. Koi bhi save kare, version ek badh jaata hai.
- `desk.save(order, version, change)` `change` ke fields likhta hai aur baaki ko nahi chhuta. Ye `True` lautata hai, ya `False` agar `version` ab sabse naya nahi hai; tab kuch nahi likha gaya.

Record lo aur use **isi kram mein** dekho:

1. `change` ke saare fields mein pehle se yahi values hain: `{"result": "already", "now": {}}` **return karo** aur save mat karo.
2. `seen` ke kuch fields ki value ab alag hai: `{"result": "look again", "now": {...}}` **return karo**, theek inhi fields ki abhi ki values ke saath, aur jo field hai hi nahi uske liye `None`.
3. Warna save karo. `True`: `{"result": "saved", "now": {}}` **return karo**. `False`: naye `get` se dobara shuru karo.

Teesre `False` ke baad `{"result": "busy", "now": {}}` **return karo**. Jo field `seen` mein nahi hai uske badalne se faisle par asar nahi padta.
