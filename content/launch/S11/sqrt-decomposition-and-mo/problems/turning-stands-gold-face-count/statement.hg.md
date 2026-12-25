Ek coin museum me ghoomne wale display stands hain. Har stand ka ek period `p` hai. Wo minute `t` par apna **gold** face tab dikhata hai jab remainder `t mod p` kam se kam `s` ho aur `s + d` se chhota ho. Baaki minutes par wo silver face dikhata hai.

Shuru me museum me koi stand nahi hai. `e` events ek ke baad ek hote hain:

- `1 p s d`: ek naya stand rakha jaata hai. Stands ko rakhe jaane ke kram me number 1, 2, 3, ... milte hain.
- `2 j`: stand number `j` hata diya jaata hai.
- `3 t`: ek visitor minute `t` ke baare me poochta hai.

**Har type 3 event ke liye batao ki abhi museum me rakhe kitne stands minute `t` par gold dikhate hain.** Sawaalon ke minute `t` kisi bhi kram me aa sakte hain.

Function `goldCounts(events)` likho (Python aur C me: `gold_counts`) jo jawab kram me lautaye.
