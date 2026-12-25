Ek medical shop counter ke paas ek shelf par zyada se zyada `cap` dawaiyan rakhti hai. Shelf **front** se **back** tak ek line hai. Teen cheezein hoti hain:

- `1 x`, customer dawai `x` maangta hai. Agar wo shelf par hai to front par aa jaati hai. Agar nahi, to shelf full hone par pehle back wali dawai store lautti hai; uske baad `x` front par rakhi jaati hai.
- `2 x`, chemist kehta hai `x` bik nahi rahi: agar shelf par hai to **back** par chali jaati hai.
- `3 x`, `x` expire ho gayi: agar shelf par hai to hata di jaati hai, jisse ek jagah khaali hoti hai.

**`ask`, `sendBack` aur `discard` likho.** `int ask(Shelf *s, int x)` `-1` lautata hai agar `x` shelf par thi, warna store lauti id, ya kuch na lauta to `0`. `void sendBack(Shelf *s, int x)` aur `void discard(Shelf *s, int x)` baaki do kaam karte hain. Structs diye hue hain; tum fields aur functions jod sakte ho. Har operation average mein tez hona chahiye.
