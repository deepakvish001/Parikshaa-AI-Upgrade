School office ke do computer wahi bills alag kram mein jodte hain. Computer decimal wale number (**float**) ke sirf lagbhag 16 digits rakhta hai, isliye totals aakhri digits mein alag ho sakte hain: Python mein `0.1 + 0.2 == 0.3` ka jawab `False` hai. "Bilkul barabar" ki jagah humein naram sawaal chahiye: kya dono **kaafi paas** hain?

**Tolerance** matlab sabse bada farq jo hum maan lete hain. Hum do rakhte hain: `atol` ek tay maatra hai, aur `rtol` bade number ka ek hissa hai, isliye bade totals mein zyada farq chalega.

$$|a - b| \le \max(\text{atol},\ \text{rtol} \cdot \max(|a|, |b|))$$

Do khaas float bhi aa sakte hain. `inf` matlab "anant" (minus taraf `-inf`), aur `nan`, "not a number", matlab koi asli total hai hi nahi.

**`close_enough(a, b, rtol, atol)` likho.** `a` aur `b` barabar lambai ke 1-D float arrays hain. `True` aur `False` ka 1-D array return karo, har jodi ka ek jawab:

- dono numbers finite (aam) hain: upar wala rule lagao;
- `inf` sirf `inf` ke paas hai, aur `-inf` sirf `-inf` ke;
- `nan` kisi ke paas nahi, doosre `nan` ke bhi nahi.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur `True` ke liye 1, `False` ke liye 0 print karta hai.
