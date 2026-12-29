Ek vaccine depot ko inspector ko har das minute ki ek row dikhani hai: uske saare trucks ki sabse garam reading. Row ek baar print ho gayi to badal nahi sakti. Pehla program das minute khatam hote hi row print kar deta tha, aur jo readings abhi raste mein thi wo chhoot jaati thi: +9 degree wala ek truck dikha hi nahi.

**`warmest_rows(messages, size, wait, ahead)` likho.** `messages` usi kram mein hain jis mein aaye. Har ek dict hai: `id`, `at` (wo minute jab aaya), `made` (wo minute jab box ne naapa) aur `temp`. Ek row `start` se `start + size - 1` tak ke minutes ki hai, jahan `start`, `size` ka multiple hai. Har message ke saath ye karo:

1. Agar `made > at + ahead`, to box ki **ghadi galat** hai: `id` ko `clock` mein daalo aur is message ke saath aur kuch mat karo.
2. `newest` ab tak ka sabse bada `made` hai, rule 1 wale messages ko chhod kar. `start` se shuru hone wali row tabhi **band** ho jaati hai jab `newest ≥ start + size + wait`, chahe usme reading ho ya na ho.
3. Agar message ki apni row band hai, to `id` ko `late` mein daalo. Warna uski reading us row mein ginti hai.

Ek dict return karo:

- `rows`: wo band rows jinme reading hai, time ke kram mein, har ek dict jisme `start`, `count` (kitni readings) aur `warmest` hain;
- `open`: har us row ka `start` jisme reading hai aur jo ant tak band nahi hui, time ke kram mein;
- `late` aur `clock`: ids, jis kram mein aaye.
