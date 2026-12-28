Ek hostel apna chat model ek graphics card par chalata hai. Jo token padha ja chuka hai, uske liye har layer kuch numbers rakhti hai, taaki wo dobara na nikaalne pade. Hostel jaanna chahta hai ki **ye store kitne bytes leta hai, aur card par kitne tokens aate hain**.

Model poore numbers ki ek dictionary `m` hai:

- `layers`: layers ki ginti. Inmein se pehli `full` layers har token rakhti hain. Baaki har layer sirf aakhri `window` tokens rakhti hai, ya saare, jab tak wo kam hon.
- `heads` aur `size`: query heads, aur ek head ke numbers.
- `groups`: kitne heads ki apni keys aur values hain. Query heads unhe baant kar chalate hain, isliye `groups` se `heads` poora divide hota hai.
- `latent`: agar 0 hai, to layer har token ke liye har group ki ek key aur ek value rakhti hai, dono `size` numbers ki. Agar 0 se zyada hai, to layer uski jagah token ka `latent` numbers wala **ek** vector rakhti hai, aur kuch nahi.
- `bits`: ek number ke bits.

`batch` chats mein se har ek ka apna store hai, sab mein tokens ki ginti barabar.

**`store_size(m, batch, tokens, limit)` likho.** Do poore numbers return karo:

1. har chat mein `tokens` tokens ke baad poore store ke bytes. Pehle saare bits jodo, phir ek hi baar poore byte tak upar round karo.
2. har chat mein tokens ki sabse badi ginti, 0 ya zyada, jisme store zyada se zyada `limit` bytes le. Agar chats kitni bhi lambi hon, store `limit` ke paar kabhi na jaaye, to `-1` return karo.
