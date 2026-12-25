Ek co-operative accounts `1` se `n` ka ledger rakhti hai. Har account `0` rupaye se shuru hota hai. Clerk ledger me **mark** laga sakta hai aur baad me us tak rewind kar sakta hai. Lekin counter par diya gaya cash asli paisa hai: **rewind cash kabhi wapas nahi leta**; wo sirf transfers aur reversals undo karta hai.

**Commands ko kram se chalao aur har ek ke liye ek line print karo.** Starter unhe padhta hai aur tumhari class `Ledger` ko call karta hai.

- `CASH a x`: `x` rupaye cash account `a` me jaate hain. `a` ka naya balance print karo.
- `SEND a b x`: `x` rupaye `a` se `b` me bhejo. Agar `a = b` hai, to `ERROR same_account` print karo. Warna, agar `a` ke paas `x` se kam hai, to `ERROR low_balance` print karo. Warna `OK id` print karo, jahan `id` sirf successful transfers ke liye `1, 2, 3, ...` hai.
- `REVERSE id`: us transfer ka paisa receiver se wapas sender ko bhejo. Agar aisa transfer nahi hai, ya pehle hi reverse ho chuka hai, ya rewind ne use undo kar diya hai, to `ERROR no_transfer` print karo. Warna, agar receiver ke paas utna amount nahi, to `ERROR low_balance` print karo. Warna `OK` print karo.
- `MARK name`: yahan mark lagao aur `OK` print karo. Ek naam dobara use ho sakta hai; same naam ke saare marks rakhe jaate hain.
- `BACK name`: is naam ka **sabse naya** mark lo. Uske baad hua har successful `SEND` aur `REVERSE`, jo pehle se undo nahi hai, undo karo: mark ke baad bheja transfer ab hai hi nahi, aur mark ke baad reverse hua transfer not reversed gina jaata hai. Is mark ke baad lage marks mit jaate hain; ye mark **rehta hai**. `OK c` print karo, jahan `c` undo hue sends aur reversals ki ginti hai. Is naam ka mark na ho to `ERROR no_mark` print karo.
- `DROP name`: is naam ka sabse naya mark aur uske baad lage saare marks hatao. Paisa nahi badalta. `OK` ya `ERROR no_mark` print karo. Same naam ka purana mark phir use ho sakta hai.
- `BALANCE a`: `a` ka balance print karo.
- `RICH`: sabse bade balance wala account aur wo balance print karo. Barabari me sabse chhota number.

Undo hue transfers ki ids dobara nahi di jaati.
