Ek ledger me accounts `1` se `n` hain, sab `0` rupaye se shuru. **Commands kram se chalao aur har ek ke liye ek line print karo.** Starter unhe padhta hai aur tumhari class `Ledger` call karta hai. **Rewind cash kabhi wapas nahi leta**; wo sirf transfers aur reversals undo karta hai.

- `CASH a x`: `x` rupaye cash account `a` me jaate hain. `a` ka naya balance print karo.
- `SEND a b x`: `x` rupaye `a` se `b` me bhejo. `a = b` ho to `ERROR same_account`. Warna `a` ke paas `x` se kam ho to `ERROR low_balance`. Warna `OK id`, jahan `id` sirf successful transfers ke liye `1, 2, 3, ...` hai.
- `REVERSE id`: us transfer ka paisa receiver se sender ko wapas karo. Aisa transfer na ho, ya pehle reverse ho chuka ho, ya rewind ne undo kiya ho, to `ERROR no_transfer`. Warna receiver ke paas utna na ho to `ERROR low_balance`. Warna `OK`.
- `MARK name`: yahan mark lagao aur `OK` print karo. Naam dobara use ho sakta hai; same naam ke saare marks rehte hain.
- `BACK name`: is naam ka **sabse naya** mark lo. Uske baad hua har successful `SEND` aur `REVERSE` jo undo nahi hua, undo karo: mark ke baad bheja transfer ab hai hi nahi, aur mark ke baad reverse hua transfer not reversed hai. Is mark ke baad wale marks mit jaate hain; ye mark **rehta hai**. `OK c` print karo, `c` = undo hue sends aur reversals. Is naam ka mark na ho to `ERROR no_mark`.
- `DROP name`: is naam ka sabse naya mark aur uske baad ke saare marks hatao. Paisa nahi badalta. `OK` ya `ERROR no_mark`. Same naam ka purana mark phir use ho sakta hai.
- `BALANCE a`: `a` ka balance.
- `RICH`: sabse bade balance wala account aur balance. Barabari me sabse chhota number.

Undo hue transfers ki ids dobara nahi di jaati.
