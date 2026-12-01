Holi special ke liye Sitapur loco shed train ke har coach ko ek rang me rangta hai. Har rang ka ek code hai. Shed ek train ko **mirror train** kehta hai agar uske colour codes engine se guard van tak aur guard van se engine tak ek jaise padhe jaayein.

Train ek linked list hai. `n` coaches hain, jinke number `1` se `n` tak hain. Coach `i` ka colour code `val[i]` hai, aur wo apne peeche coach `nxt[i]` se juda hai. Engine coach `h` ko kheenchta hai, jo pehla coach hai. Aakhri coach ka `nxt = 0` hai. Har coach train par theek ek baar hai, par numbers kisi khaas kram me nahi hain.

**Har train ke liye `YES` print karo agar wo mirror train hai, warna `NO`. Phir agli line par train ke colour codes pehle coach se aakhri tak print karo, beech me spaces.**

Doosri line ek jaanch hai. Shed ka niyam hai ki check karte waqt tum coaches ko dobara jod sakte ho, sirf kuch variables use karke, par train bilkul waise hi jaani chahiye jaise aayi thi. To apne check ke baad, coach `h` se train par phir chalo aur jo dikhe wo print karo.

Coaches arrays me rakhe nodes hain: `val[i]` node `i` ki value hai, `nxt[i]` uska `next` hai, aur `0` `nullptr` / `null` ka kaam karta hai. Tum arrays par chal sakte ho, ya pointers (C++) ya references (Java) se asli nodes bana sakte ho.

Do functions likho:

- `reverseChain(nxt, start)` (Python aur C me: `reverse_chain`) coach `start` se shuru hokar `0` par khatam hone wali chain ko ulta karta hai, aur uska naya pehla coach lautata hai;
- `isMirror(val, nxt, head)` (Python aur C me: `is_mirror`) batata hai ki train mirror train hai ya nahi, aur `nxt` ko bilkul waisa hi chhodta hai jaisa tha.

Idea: slow aur fast pointer se beech dhoondho, doosre aadhe ko ulta karo, dono aadhon ko compare karo, phir doosre aadhe ko wapas ulta karo. Ek coach ki train mirror train hai.
