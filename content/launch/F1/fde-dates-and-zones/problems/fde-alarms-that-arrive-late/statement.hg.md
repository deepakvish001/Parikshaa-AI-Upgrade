Pata karo ki har crane ki ghadi kitni galat hai, aur har alarm ka asli time do.

Ek crane rental company overload ke alarm jama karti hai. Ek alarm "banne se chaar minute pehle pahunch gaya", kyunki cranes ki ghadiyan galat hain. Tumhare server ki ghadi sahi hai.

**`mend_times(alarms, limit)` likho.** Har alarm ek dict hai: `id`, `crane`, `made` (crane ki ghadi ka time) aur `arrived` (tumhare server ka time). Time `2026-05-04 23:58:10` jaise hain, UTC mein.

Ye baatein pakki hain:

- Har ghadi apne ek pakke farq se galat hai, slow ya fast, poori file mein utni hi.
- Alarm asli banne ke time se pehle kabhi nahi pahunchta. Signal na ho to wo rukta hai, kabhi kabhi ghanton.
- Har crane ka **kam se kam ek** alarm usi second pahuncha jis second wo bana. Kaunsa, ye kisi ko nahi pata.

**Ek dict return karo:**

- `slow`: har crane ke liye, uski ghadi kitne second peeche hai; fast ho to zero se kam.
- `times`: har alarm ke banne ka asli time, file ke kram mein aur usi form mein.
- `late`: un alarms ke `id` jo `limit` second **se zyada** ruke, file ke kram mein.
