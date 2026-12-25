Ek seedhi road par `n` poles hain. Pole `i` shuru se `x[i]` metre door hai, aur poles paas se door ke kram me diye gaye hain. Us par `w[i]` ghar chalte hain, jo `0` bhi ho sakte hain.

Har ghar ko transformer se apne pole tak **apna alag taar** chahiye, to transformer position `p` par lagane se pole `i` ke liye `w[i] · |x[i] - p|` metre taar lagta hai.

Tumhe `q` events kram se milte hain:
- `1 i v`: pole `i` par ab `v` ghar chalte hain.
- `2 l r`: ek transformer ko sirf poles `l` se `r` ko bijli deni hai. Tum use road par kahin bhi laga sakte ho. **Taar ki sabse kam total lambai print karo.**

Sawaal se kuch banta ya badalta nahi. Agar in poles par ek bhi ghar nahi hai, to jawab `0` hai.

Function `wireNeeded(x, w, events)` likho (Python aur C me: `wire_needed`) jo type 2 events ke answers kram se lautaye.
