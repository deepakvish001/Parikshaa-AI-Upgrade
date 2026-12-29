Train `n` coaches ki linked list hai, `1` se `n` numbered. Coach `i` ka colour code `val[i]` hai aur wo coach `nxt[i]` se juda hai; pehla coach `h` hai, aur aakhri ka `nxt = 0`. Train **mirror train** hai agar uske codes aage se aur peechhe se same padhe jaayein.

**Har train ke liye mirror train ho to `YES`, warna `NO` print karo. Agli line me pehle coach se aakhri tak colour codes print karo.**

Doosri line check karti hai ki tumhare kaam ke baad train waisi hi hai. Check karte waqt sirf kuch variables se links badal sakte ho, par unhe wapas theek karo, phir `h` se train dobara chalo.

Coaches arrays me nodes hain: `val[i]` node `i` ki value hai, `nxt[i]` uska `next`, aur `0`, `nullptr` / `null` ka kaam karta hai. Arrays par chal sakte ho ya asli nodes bana sakte ho.

Do functions likho:

- `reverseChain(nxt, start)` (Python aur C me: `reverse_chain`) `start` se shuru aur `0` par khatam chain ko ulta kare, aur uska naya pehla coach lautaaye;
- `isMirror(val, nxt, head)` (Python aur C me: `is_mirror`) batao train mirror hai ya nahi, aur `nxt` ko bilkul waisa hi chhodo.

Idea: slow aur fast pointer se middle dhoondo, doosra half ulta karo, dono halves milao, phir wapas ulta karo. Ek coach wali train mirror train hai.
