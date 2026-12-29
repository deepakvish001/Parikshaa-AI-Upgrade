Jaancho ki test set par naye version ka gain asli hai ya kismat, poore customers ko kai baar random chunkar.

Ek food delivery ke complaint sorter ka version 2 purane se zyada test messages sahi karta hai. Lalita, jo iska paisa deti hai, poochhti hai ki kya wo doosre customers ke saath bhi jeetega. Ek naaraz customer ne unmein se 40 messages likhe, lagbhag sab ek jaise. Wo ek saboot hai, 40 nahi.

**`by_luck(messages, rounds, sure, draw)` likho.** Ek message aisa hai: `{"customer": "C-7", "old_ok": false, "new_ok": true}`.

- Customer ka **gain** hai uske messages mein naye version ke sahi ki ginti, minus purane ke sahi ki ginti.
- `c` customers ki ginti hai. Unka order wo hai jismein har ek `messages` mein pehli baar aata hai.
- `draw(c)` 0 se `c - 1` tak ek poora number deta hai: us order mein ek customer ki jagah.

`rounds` rounds chalao, ek ke baad ek. Har round mein:

1. `c` customers chuno, ek ke baad ek. Wahi customer kai baar aa sakta hai, aur tab har baar gina jaata hai.
2. Jitne aaye un sab ke gain jodo.
3. Round **jeeta** hua hai agar ye jod 0 se upar ho.

Har customer chunne ke liye `draw` ko theek ek baar call karo, kyunki numbers ek pakke seed se aate hain aur tumhara result milna chahiye.

**`{"gain": ..., "won": ..., "real": ...}` return karo:**

- `gain`: saare messages par gain, jaise wo hain;
- `won`: jeete hue rounds ki ginti;
- `real`: `true` agar **kam se kam** `sure` percent rounds jeete gaye, warna `false`.
