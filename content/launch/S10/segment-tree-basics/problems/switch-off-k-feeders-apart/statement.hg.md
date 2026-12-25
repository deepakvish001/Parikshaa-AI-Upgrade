Ek electricity board ke paas `n` feeders ek row me hain. Feeder `i` par `a[i]` load hai. Bijli kam padne par board kuch feeders band karta hai. **Do padosi feeders ek saath kabhi band nahi ho sakte**, kyunki unke beech ki gali me poora andhera ho jaayega.

Tumhe `q` events kram se milte hain:
- `1 i x 0`: feeder `i` ka load `x` ho jaata hai.
- `2 l r k`: aaj sirf feeders `l` se `r` band ho sakte hain, aur unme se **theek `k`** band karne hain. **Sabse zyada kitna total load bach sakta hai, print karo.** Agar bina do padosiyon ke `k` feeders nahi chune ja sakte, to `-1` print karo.

Sawaal baad ke events ke liye kuch band nahi karta. Sirf `l` se `r` ke feeders gine jaate hain, to feeder `l - 1` ya `r + 1` kisi choice ko nahi rokta.

Function `bestRelief(load, events)` likho (Python aur C me: `best_relief`) jo type 2 events ke answers kram se lautaye.
