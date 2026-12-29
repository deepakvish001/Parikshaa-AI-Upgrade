**Saare `2^k` cards ka aisa kram batao ki line me alag alag badlaavon ki ginti sabse zyada ho.** Agar kai kram sabse achhe hon, to koi bhi ek print karo.

- Cards ke numbers `0` se `2^k - 1` hain, `k` lamps ke har on-off pattern ke liye ek: lamp `i` on ho to bit `i` `1` hai.
- Do padosi cards ke beech **badlaav** un lamps ka set hai jo dono me se theek ek me on hain. Number ki tarah ye dono card numbers ka bitwise XOR hai.
- Pehla card `a` hona chahiye aur aakhri card `b`.

Function `cardOrder(k, a, b)` likho (Python aur C me: `card_order`) jo line lautaye.
