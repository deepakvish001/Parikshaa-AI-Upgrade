Update ke liye server band karo, bina us par chal rahi ticket sales khoye.

Metro ke station par do server hain, aur ek router sales unme baantta hai. Pichhle update mein ek passenger paise de chuka tha, server band ho gaya, aur ticket nahi nikla.

**`shut_down(server, notice, limit)` likho.** Band karne ka order second `0` par aata hai. `server` diya gaya hai:

- `server.say_not_ready()`: router ko doosra server use karne ko kehta hai. Wo der se dekhta hai: `notice` second aur nayi sales yahin aati hain.
- `server.close_door()`: ab se har nayi sale mana hai.
- `server.open_sales()`: abhi chal rahi sales, jis kram mein shuru hui, dicts mein `id` aur `paid` ke saath (`true` jab paise le liye gaye).
- `server.keep(id)`: sale ko likh leta hai, taaki update hua server use poora kare.
- `server.cancel(id)`: sale khatam karta hai; passenger ko phir se shuru karna hoga.
- `server.stop()`: program band karta hai. Jo sales tab bhi khuli hain wo kho jaati hain.
- `server.now()` second batata hai, `server.sleep(s)` poore `s` second rukta hai.

**Ye karo:**

1. Router ko turant batao. Darwaaza second `notice` par band karo, na pehle na baad mein, chahe koi sale chal bhi na rahi ho.
2. Phir turant se shuru karke har second dekho, aur jis pehle second mein koi sale khuli na ho usi mein server band karo.
3. Agar second `limit` par bhi sales khuli hain, order aane se gin kar: jo **tab tak paid** hai use `keep` karo, baaki ko `cancel`, jis kram mein wo shuru hui. Phir stop karo.

Function ke aas paas ka program server aur router ban jaata hai, aur jo hua wo print karta hai.
