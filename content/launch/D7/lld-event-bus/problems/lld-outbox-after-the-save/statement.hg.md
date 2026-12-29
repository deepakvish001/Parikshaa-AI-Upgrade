**`Store` aur `Inbox` classes likho**, taaki event tabhi nikle jab uska change save ho chuka ho, aur do baar pahunchne par bhi ek hi baar handle ho.

Do interface diye hue hain. `Sender.send(id, text)` `true` return karta hai jab event pakka pahunch gaya; `false` ka matlab hai ki jawab nahi aaya: wo pahuncha bhi ho sakta hai, nahi bhi. `Listener.on(text)` event ko handle karta hai.

`Store(sender)` key ke hisaab se poore number rakhta hai. Ek waqt mein zyada se zyada ek change khula hota hai.

- `begin()` change kholta hai; agar pehle se ek khula hai to `false`.
- `set(key, value)` aur `note(text)` khule change mein ek value aur ek event likhte hain; koi khula na ho to `false`.
- `save()` change band karta hai: uski values ab se maani jaati hain, aur uske events `note` ke kram mein outbox ke aakhir mein jaate hain. Har ek ko agla number milta hai: har store mein `1`, `2`, `3` aur aage. Kuch bheja nahi jaata. Koi khula na ho to `false`.
- `cancel()` change band karta hai aur uski values aur events bhool jaata hai; un par koi number kharch nahi hota. Koi khula na ho to `false`.
- `get(key)` **save hui** value return karta hai, na ho to `0`.
- `deliver()` outbox ke events bhejta hai, sabse purana pehle. `true` ke baad event outbox se hamesha ke liye nikal jaata hai. Pehle `false` par ruk jaata hai, aur wo event line mein sabse aage hi rehta hai. Wo return karta hai ki kitne event outbox se nikle. Change khula ho tab bhi aise hi chalta hai.
- `waiting()` outbox ke numbers kram se return karta hai.

`Inbox(listener)` doosri taraf khada hai. `receive(id, text)` text listener ko deta hai aur `true` return karta hai jab number is inbox ke liye naya ho; jo number pehle aa chuka hai us par kuch nahi karta aur `false` return karta hai. Numbers kisi bhi kram mein aa sakte hain.
