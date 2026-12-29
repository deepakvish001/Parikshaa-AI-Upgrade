Metro ke har station par do server hain, aur ek chhota router machines ki ticket sales unme baantta hai. Update ke liye ek server band hota hai aur doosra chalta rehta hai. Pichhle update mein ek passenger paise de chuka tha, server uske neeche se band ho gaya, aur ticket nahi nikla. Gyarah aur logon ne "sale refused" dekha.

**`shut_down(server, notice, limit)` likho.** Band karne ka order second `0` par aata hai. `server` tumhe diya gaya hai:

- `server.say_not_ready()`: router ko kehta hai ki nayi sales doosre server ko bhejo. Router kabhi kabhi hi dekhta hai, isliye `notice` second aur nayi sales yahin aati rehti hain.
- `server.close_door()`: ab se ye server har nayi sale ko mana kar deta hai.
- `server.open_sales()`: jo sales abhi chal rahi hain, jis kram mein shuru hui, dicts mein `id` aur `paid` ke saath (`true` jab paise le liye gaye).
- `server.keep(id)`: sale ko likh leta hai, taaki update hua server use poora kare.
- `server.cancel(id)`: sale khatam karta hai; machine passenger se phir se shuru karne ko kehti hai.
- `server.stop()`: program band karta hai. Jo sales tab bhi khuli hain wo kho jaati hain.
- `server.now()` second batata hai, `server.sleep(s)` poore `s` second rukta hai.

Metro kya chahti hai:

1. Router ko turant batao. Darwaaza second `notice` par band karo, na pehle na baad mein, chahe koi sale chal bhi na rahi ho.
2. Phir khuli sales ko khatam hone do. Turant se shuru karke har second dekho, aur jis pehle second mein ek bhi khuli na ho usi mein server band karo.
3. Agar second `limit` par bhi sales khuli hain, order aane se gin kar: jo **tab tak paid** hai use `keep` karo, baaki ko `cancel`, jis kram mein wo shuru hui. Phir stop karo.

Function ke aas paas ka program server aur router ban jaata hai, aur jo hua wo print karta hai.
