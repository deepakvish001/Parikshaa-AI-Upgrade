Dor ki har patang ke liye batao pehli sakht oonchi patang kitne links door hai.

`n` patang, `1` se `n` numbered, ek dor par ek ke baad ek bandhi hain, number order me nahi. Patang `head` pehli hai, haath ke sabse paas, aur `next_k` patang `k` ke baad wali; aakhri ka `next_k = 0`. Patang `k` `h_k` unchai par udti hai.

- Patang `k` ka jawab uske baad **pehli** sakht oonchi patang tak ke **links** hain; theek agli patang 1 link door hai.
- **Same** unchai nahi ginti.
- Baad me koi oonchi na ho to jawab `0`.

**Patang `1, 2, ..., n` ke jawab number order me ek line par print karo.**

`higherKiteGaps(head, nxt, h)` likho (Python aur C me: `higher_kite_gaps`). `6 · 10^4` patang ho sakti hain, to har patang se chalna (lagbhag `1.8 · 10^9` steps) bahut dheema hai.
