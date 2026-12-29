Har time window ki sabse garam reading nikaalo, jabki readings der se aati hain aur band window badal nahi sakti.

Ek vaccine depot ko inspector ko apne trucks ki readings ki har das minute ki ek row dikhani hai. Pehla program row bahut jaldi band kar deta tha, aur +9 degree wala ek truck dikha hi nahi.

**`warmest_rows(messages, size, wait, ahead)` likho.** `messages` usi kram mein hain jis mein aaye, har ek dict: `id`, `at` (wo minute jab aaya), `made` (wo minute jab box ne naapa) aur `temp`. Ek row `start` se `start + size - 1` tak ke minutes ki hai, jahan `start`, `size` ka multiple hai. Har message ke liye:

1. Agar `made > at + ahead`, to box ki **ghadi galat** hai: `id` ko `clock` mein daalo aur uske saath aur kuch mat karo.
2. `newest` ab tak ka sabse bada `made` hai, rule 1 wale messages ko chhod kar. `start` se shuru hone wali row tabhi **band** ho jaati hai jab `newest ≥ start + size + wait`, reading ho ya na ho.
3. Message ki apni row band hai to `id` ko `late` mein daalo. Warna uski reading us row mein ginti hai.

**Ek dict return karo:**

- `rows`: reading wali band rows, time ke kram mein, har ek dict jisme `start`, `count` (kitni readings) aur `warmest` hain;
- `open`: har us reading wali row ka `start` jo ant tak band nahi hui, time ke kram mein;
- `late` aur `clock`: ids, jis kram mein aaye.
