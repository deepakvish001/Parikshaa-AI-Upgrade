Ahmedabad me Uttarayan par Hetal ek **kite train** udaati hai: `n` patang, `1` se `n` tak numbered, ek hi lambi dor par ek ke baad ek bandhi. Patang apne numbers ke kram me nahi bandhi hain. Patang `head` sabse pehle bandhi hai, Hetal ke haath ke sabse paas, aur `next_k` wo patang hai jo patang `k` ke theek baad bandhi hai (haath se aur door). Aakhri patang ke liye `next_k = 0`.

Har patang apni oonchai `h_k` par udti hai. Har patang ke liye Hetal jaanna chahti hai ki use dor par, haath se door ki taraf, kitna aage dekhna padega taaki **strictly oonchi** udti patang mile:

- patang `k` ka jawab patang `k` se dor par uske baad ki **pehli** strictly oonchi patang tak ke **links** ki ginti hai; theek agli patang 1 link door hai;
- **barabar** oonchai wali patang nahi ginti;
- agar patang `k` ke baad koi patang oonchi nahi, to jawab `0` hai.

**Patang `1, 2, ..., n` ke jawab, unke numbers ke kram me, ek line par print karo.**

Ek function `higherKiteGaps(head, nxt, h)` likho (Python aur C me: `higher_kite_gaps`) jo jawab lautaye.

`6 · 10^4` tak patang ho sakti hain. Har patang se dor par aage chalne me lagbhag `1.8 · 10^9` steps lag sakte hain, jo bahut dheema hai.
