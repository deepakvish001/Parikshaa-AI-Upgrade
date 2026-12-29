Ek crane rental company apni cranes se overload ke alarm jama karti hai. Har alarm mein `made` hai, crane ki apni ghadi ka time, aur `arrived`, tumhare server ka time. Safety officer shikayat karta hai: "Ek alarm banne se chaar minute pehle hi pahunch gaya!"

Cranes ki ghadiyan mahinon se kisi ne set nahi ki. Har ghadi apne ek pakke farq se galat hai, slow ya fast, aur poori file mein utni hi galat rehti hai. Tumhare server ki ghadi sahi hai. Do baatein aur pakki hain:

- Alarm asli banne ke time se pehle kabhi nahi pahunchta. Tunnel mein wo signal aane tak rukta hai, kabhi kabhi ghanton.
- File ki har crane ka **kam se kam ek** alarm usi second pahuncha jis second wo bana. Kaunsa, ye kisi ko nahi pata.

**`mend_times(alarms, limit)` likho.** Har alarm ek dict hai: `id`, `crane`, `made` aur `arrived`, dono time `2026-05-04 23:58:10` jaise, UTC mein. Ek dict return karo jisme

- `slow`: har crane ke liye, uski ghadi sahi time se kitne second peeche hai, ghadi fast ho to zero se kam number;
- `times`: har alarm ke banne ka asli time, file ke kram mein aur usi form mein;
- `late`: un alarms ke `id` jo `limit` second **se zyada** ruke, file ke kram mein.
