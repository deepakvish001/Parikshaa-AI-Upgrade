Nikaalo ki **chat model ka KV cache kitne bytes leta hai, aur memory limit me kitne tokens aate hain**. Har padhe gaye token ke liye har layer kuch numbers rakhti hai.

Model whole numbers ki dictionary `m` hai:

- `layers`: layers ki ginti. Pehli `full` layers har token rakhti hain. Baaki har ek sirf aakhri `window` tokens rakhti hai, ya jab kam hon to saare.
- `heads` aur `size`: query heads aur ek head me numbers.
- `groups`: kitne heads ke apne keys aur values hain. Query heads unhe share karte hain, isliye `heads`, `groups` se poora bhaag hota hai.
- `latent`: 0 ho to layer har token ke liye har group ka `size` numbers ka ek key aur ek value rakhti hai. 0 se zyada ho to uski jagah token ke liye `latent` numbers ka **ek** vector rakhti hai, aur kuch nahi.
- `bits`: ek number ke bits.

`batch` chats me se har ek ka apna store hai jisme utne hi tokens hain.

**`store_size(m, batch, tokens, limit)` likho.** Do whole numbers return karo:

1. har chat me `tokens` tokens ke baad poore store ke bytes. Pehle saare bits jodo, phir ek baar poore byte tak upar round karo.
2. har chat me tokens ki sabse badi ginti, 0 ya zyada, jiske liye store zyada se zyada `limit` bytes le. Chats kitni bhi lambi hon aur store `limit` kabhi paar na kare, to `-1` return karo.
