Ek coal mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave `i` kisi purani cave `p_i` se khodi gayi hai. Gas ke puff ko `i` aur `p_i` ke beech ka tunnel paar karne me theek `w_i` minutes lagte hain, dono directions me. Isliye kinhi do caves ke beech theek ek raasta hai.

Kabhi kabhi koi cave leak karne lagti hai. **Jo leak minute `t` par khulta hai, wo har minute `t + 1, t + 2, t + 3, ...` par ek puff bhejta hai.** Agar use minute `s` par seal kiya jaaye, to uska aakhri puff minute `s` par nikalta hai. Puff apni cave me turant pahunch jaata hai. Wahan se wo saare tunnels me failta hai aur mine ki har doosri cave tak ek baar, akele raaste se, pahunchta hai. Jo puffs raaste me hain wo leak seal hone ke baad bhi pahunchte hain.

Tumhe `q` lines time ke order me milti hain:

- `1 t v`: minute `t` par cave `v` me leak khulta hai. Us waqt `v` me koi doosra leak khula nahi hota.
- `2 t v`: minute `t` par cave `v` ka khula leak seal ho jaata hai. Wahi cave baad me phir leak kar sakti hai.
- `3 t v`: ab tak ke saare leaks ke kitne puffs minute `t` tak, theek minute `t` par pahunchne wale bhi milakar, cave `v` me pahunch chuke hain?

**Kind `3` ki har line ka jawab do.**

Function `puffsArrived(n, p, w, ops)` likho (Python aur C me: `puffs_arrived`) jo answers order me lautaye.
