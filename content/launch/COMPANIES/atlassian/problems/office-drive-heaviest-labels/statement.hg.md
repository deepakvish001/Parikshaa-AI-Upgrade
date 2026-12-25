Ek office apni files ek shared drive par rakhta hai. Drive ek log likhti hai, har save ka ek record, time ke order me. Record me file ka `id`, uska naya `size` aur uske labels hote hain.

- Same `id` wala baad ka record pehle wale ko **replace** karta hai: purana size aur purane labels khatam.
- `size` `0` wala record matlab file **delete** ho gayi. Uske koi labels nahi hote. Wahi `id` baad me dobara save ho sakta hai.
- Ek file par 0 se 3 alag labels ho sakte hain. Uska poora size uske **har** label me gina jaata hai.

**Drive par abhi jo files hain unka total size batao, har file ek baar, aur phir wo `k` labels jinme sabse zyada size hai.** Bade size wala label pehle aata hai. Size barabar ho to **kam** files wala label pehle. Dono barabar hon to alphabetical order me pehla label pehle. Jis label me abhi koi file nahi, wo list me nahi aata.

Function `heaviestLabels(n, k, ids, sizes, labels)` likho (Python aur C me: `heaviest_labels`).
