**Har `S` event ke liye serve hue patient ka number batao, ya `-1` agar koi wait nahi kar raha.** Patients ki ek line me teen events hote hain:

- `J x`: patient `x` line ke peeche judta hai.
- `U x`: patient `x` urgent hai aur beech me aata hai. Agar `len` log wait kar rahe hain, to `x` pehle `(len + 1) / 2` logon (neeche round) ke theek peeche khada hota hai.
- `S`: sabse aage wala patient serve hokar chala jaata hai.

Function `serveTokens(ops)` likho (Python aur C me: `serve_tokens`) jo ye numbers kram se lautaye.
