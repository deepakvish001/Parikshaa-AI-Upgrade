Ek mithai ki dukaan me `k` ek jaise ovens hain aur tay time wale orders ki list hai. Koi oven khaali na hone ki wajah se kitne orders lautaaye gaye, wo gino.

Har order do numbers `l` aur `r` hai: use minute `l` se minute `r` tak ek oven chahiye. Jis pal minute `r` shuru hota hai, oven phir khaali, yaani jis oven ka order minute 30 par khatam hota hai wo minute 30 par naya order le sakta hai.

Orders apne start minute `l` ke order me liye jaate hain. Do ka `l` same ho to register me pehle likha wala pehle. Jab order ka start minute aata hai:

- minute `l` par kam se kam ek oven khaali ho, to order kisi khaali oven me jaata hai;
- warna order **lauta diya** jaata hai. Wo na rukta hai, na baad ke time par jaata hai.

**Har din ke liye lautaaye gaye orders ki ginti print karo** (har order ko oven mile to `0`).

`turnedAway(orders, k)` function likho (Python aur C me: `turned_away`) jo ek din ka ye number lautaaye. Ek din me `5 · 10^4` orders ho sakte hain aur `k` bada ho sakta hai, isliye har order ke liye har oven check karna bahut slow hai.
