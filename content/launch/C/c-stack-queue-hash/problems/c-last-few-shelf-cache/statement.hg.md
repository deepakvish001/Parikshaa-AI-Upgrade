Aisi shelf ke liye **`ask`, `sendBack` aur `discard` likho** jo **front** se **back** tak ek line mein zyada se zyada `cap` dawaiyan rakhti hai.

- `1 x`, customer dawai `x` maangta hai. Agar wo shelf par hai to front par aa jaati hai. Agar nahi, to shelf full hone par pehle back wali dawai store lautti hai; uske baad `x` front par rakhi jaati hai.
- `2 x`, `x` bik nahi rahi: agar shelf par hai to **back** par chali jaati hai.
- `3 x`, `x` expire ho gayi: agar shelf par hai to hata di jaati hai, jisse ek jagah khaali hoti hai.

`int ask(Shelf *s, int x)` `-1` lautata hai agar `x` shelf par thi, warna store lauti id, ya kuch na lauta to `0`. `void sendBack(Shelf *s, int x)` aur `void discard(Shelf *s, int x)` baaki do kaam karte hain. Structs diye hue hain; tum fields aur functions jod sakte ho. Har operation average mein tez hona chahiye.
