**Ek class `RetryBudget` likho jo poore bijli bill app ke liye tay kare ki fail hui payment call bank ko phir bheji jaaye ya nahi.**

Jab bank ka system kharab ho, to har call fail hoti hai. Tab har call dobara bheji jaaye to bank par aam din se kai guna load aata hai. Isliye saare retries milkar first calls ka sirf chhota hissa ho sakte hain.

Program ek `RetryBudget(percent, spare, window)` banata hai aur do methods call karta hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata.

- `first(now)` tab call hota hai jab nayi payment pehli baar bank ko bheji jaati hai. Ye kuch nahi lautata.
- `may_retry(now)` tab call hota hai jab koi payment call fail hui ho. Phir bhejna theek ho to `True` lautao; wo turant bheji jaati hai. Nahi to `False` lautao; tab ye payment chhod di jaati hai.

**Niyam.** Sirf pichhle `window` seconds gine jaate hain: jo call samay `t` par hui, wo `now` par tabhi gini jaati hai jab `now − t < window`. Maano

- `calls` wo first calls hain jo ginti me hain,
- `used` wo retries hain jo ginti me hain, yaani jitni baar tumne `True` lautaya.

Allowed ginti hai `calls` × `percent` / 100, neeche ki taraf round karke, ya `spare` agar wo bada ho. `True` lautao jab `used` allowed ginti se kam ho, warna `False`.

- Retry first call nahi hai: wo allowed ginti ko kabhi nahi badhata.
- Mana kiya hua retry bheja hi nahi gaya, isliye wo kahin nahi gina jaata.
- Payment retry ke baad phir fail ho sakti hai aur phir pooch sakti hai, isi niyam se.
- Ek hi samay wali lines diye hue kram me hoti hain.

**Java, C++ aur JavaScript me.**

- `may_retry` ka naam `mayRetry` hai. Ye `true` ya `false` lautata hai.
