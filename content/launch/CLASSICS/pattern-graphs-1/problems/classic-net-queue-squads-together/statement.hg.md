Gurdeep ke cricket club me ek hi practice net hai, aur `n` players (number `1` se `n`) ko uske liye ek line me khada hona hai. Kuch players `m` squads (number `1` se `m`) me se kisi ek ke hain. Squad `0` matlab player ki koi squad nahi.

Line ko do sharten maan ni hain:

1. Ek squad ke saare players **ek saath** khade hon, ek block ki tarah. Bina squad wala player in blocks ke bahar kahin bhi khada ho sakta hai.
2. Har rule `a b` mana jaaye: player `a`, player `b` se **pehle kahin** khada ho. Dono ek squad ke ho sakte hain ya alag squads ke.

**Koi bhi aisi line batao jo dono sharten maane, ya batao ki aisi koi line nahi hai.**

Function `orderPlayers(n, m, squad, rules)` likho (Python aur C me: `order_players`). `squad` me players `1..n` ki squad hai, aur har rule ek pair `(a, b)` hai. Ye line lautata hai, ya line na ho to khaali result. C me ye `order` bharta hai aur `1` lautata hai, warna `0`.
