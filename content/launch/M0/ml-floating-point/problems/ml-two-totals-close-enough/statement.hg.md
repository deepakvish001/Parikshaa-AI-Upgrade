`a` aur `b` ke har jode ke liye batao ki dono numbers **kaafi paas** hain ya nahi.

Float sirf lagbhag 16 digits rakhta hai, isliye Python me `0.1 + 0.2 == 0.3` `False` hai. Isliye hum ek **tolerance** tak ka farak maan lete hain: `atol` fixed amount hai, aur `rtol` bade number ka hissa.

$$|a - b| \le \max(\text{atol},\ \text{rtol} \cdot \max(|a|, |b|))$$

`inf` matlab anant (`-inf` minus taraf), aur `nan`, "not a number", matlab koi asli total nahi.

**`close_enough(a, b, rtol, atol)` likho.** `a` aur `b` same lambai ke 1-D float arrays hain.

**`True` aur `False` ka 1-D array return karo, har jode ke liye ek:**

- dono numbers finite (aam) hon to upar wala rule lagao;
- `inf` sirf `inf` ke paas hai, aur `-inf` sirf `-inf` ke;
- `nan` kisi ke paas nahi, doosre `nan` ke bhi nahi.

Inputs ko mat badalna. Aas paas ka program cases padhta hai aur `True` ke liye 1, `False` ke liye 0 print karta hai.
