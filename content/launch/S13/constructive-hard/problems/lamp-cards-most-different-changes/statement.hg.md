Kochi ke ek puzzle box me `k` lamps ek line me hain. Lamps ke har on-off pattern ke liye ek card hai, isliye `2^k` cards hain. Card ka number uska pattern hai, binary number ki tarah padha hua: lamp `i` on ho to bit `i` `1` hai. Yaani cards ke numbers `0` se `2^k - 1` hain.

Meera saare cards ek line me rakhti hai. Do padosi cards ke beech kuch lamps badalte hain. Ye **badlaav** un lamps ka set hai jo dono me se theek ek card me on hain. Number ki tarah ye dono card numbers ka bitwise XOR hai.

Pehla card `a` hona chahiye aur aakhri card `b`.

**Saare `2^k` cards ka aisa kram batao ki line me alag alag badlaavon ki ginti sabse zyada ho.** Agar kai kram sabse achhe hon, to koi bhi ek print karo.

Function `cardOrder(k, a, b)` likho (Python aur C me: `card_order`) jo line lautaye.
