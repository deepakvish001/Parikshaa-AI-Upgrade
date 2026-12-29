`n` players (number `1` se `n`) ki ek line banao jisme squads saath rahein aur "pehle" wale rules poore hon. Kuch players `m` squads (number `1` se `m`) me se kisi ek ke hain. Squad `0` matlab koi squad nahi.

1. Ek squad ke saare players **ek saath** khade hon, ek block ki tarah. Bina squad wala player in blocks ke bahar kahin bhi khada ho sakta hai.
2. Har rule `a b` mana jaaye: player `a`, player `b` se **pehle kahin** khada ho. Dono ek squad ke ho sakte hain ya alag squads ke.

**Koi bhi aisi line batao jo dono sharten maane, ya batao ki aisi koi line nahi hai.**

Function `orderPlayers(n, m, squad, rules)` likho (Python aur C me: `order_players`). `squad` me players `1..n` ki squad hai, aur har rule ek pair `(a, b)` hai. Ye line lautata hai, ya line na ho to khaali result. C me ye `order` bharta hai aur `1` lautata hai, warna `0`.
