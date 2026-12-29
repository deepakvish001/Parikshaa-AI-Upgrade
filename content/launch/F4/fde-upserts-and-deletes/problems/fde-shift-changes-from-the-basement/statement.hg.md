**`shift_board(messages)` likho**: badlav ke messages se shifts ka board banao. Messages **kisi bhi kram mein aate hain, aur kuch do baar**.

Ek staffing agency ke coordinators hospital ki shifts phone par badalte hain, aksar bina signal ke. Ek cancel hui night shift phir board par aa gayi, aur ek assistant ka safar bekaar gaya.

`messages` aane ke kram mein list hai. Shift ke har badlav ka naya, zyada bada `version` hota hai. Message in do mein se ek hai:

- `{"shift": "SH-1", "version": 3, "start": "20:00", "worker": "W7"}`: is version mein poori shift (jab tak kisi ne li nahi, `worker` `null` hai);
- `{"shift": "SH-1", "version": 4, "cancelled": true}`: shift cancel hai.

Message tabhi gina jaata hai jab uska version **us shift ke pehle aaye har version se bada** ho. Baaki sab ignore hote hain. Cancel hui shift board par nahi hoti, par usse bhi bada version use wapas la sakta hai.

**Ek dict return karo**:

- `board`: ant mein board par jo shifts hain, unse `{"start": ..., "worker": ...}` tak ka dict;
- `ignored`: kitne messages ignore hue.
