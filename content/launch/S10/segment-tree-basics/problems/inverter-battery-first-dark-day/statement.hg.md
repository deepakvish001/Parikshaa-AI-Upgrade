Ek family apne inverter battery ke `n` din plan karti hai. Din `i` par charge `d[i]` units badalta hai: solar se mila minus ghar ka use, to ye negative bhi ho sakta hai. Battery bahut badi hai aur uski koi upper limit nahi.

Tumhe `q` events kram se milte hain:

- `1 i x`: plan badalta hai, ab `d[i] = x`.
- `2 l c`: din `l` ki subah battery me `c` units hain. Din `l, l+1, ...` aate hain. **Wo pehla din print karo jiske end me charge 0 se neeche ho.** Agar din `n` tak aisa na ho, to `-1` print karo.

Charge theek `0` ho to sab theek hai. Sawaal se kuch nahi badalta. Function `darkDays(change, events)` likho (Python aur C me: `dark_days`) jo type 2 events ke answers lautaye.
