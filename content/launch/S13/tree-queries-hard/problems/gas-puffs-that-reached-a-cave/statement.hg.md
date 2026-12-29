Gino ki ab tak ke saare leaks ke kitne gas puffs minute `t` tak cave `v` me pahunch chuke hain.

- `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave `i` kisi purani cave `p_i` se khodi gayi hai. Kinhi do caves ke beech theek ek raasta hai.
- Puff ko `i` aur `p_i` ke beech ka tunnel paar karne me theek `w_i` minute lagte hain, dono directions me.
- **Jo leak minute `t` par khulta hai, wo har minute `t + 1, t + 2, t + 3, ...` par ek puff bhejta hai.** Agar use minute `s` par seal karein, to aakhri puff minute `s` par nikalta hai.
- Puff apni cave me turant pahunchta hai. Wo saare tunnels me failta hai aur har doosri cave tak ek baar, akele raaste se, pahunchta hai. Raaste wale puffs leak seal hone ke baad bhi pahunchte hain.

Tumhe `q` lines time ke order me milti hain:

- `1 t v`: minute `t` par cave `v` me leak khulta hai. Us waqt `v` me koi doosra leak khula nahi.
- `2 t v`: minute `t` par cave `v` ka khula leak seal hota hai. Cave baad me phir leak kar sakti hai.
- `3 t v`: minute `t` tak, theek minute `t` par pahunchne wale bhi milakar, cave `v` me kitne puffs pahunche hain?

**Kind `3` ki har line ka jawab do.**

`puffsArrived(n, p, w, ops)` likho (Python aur C me: `puffs_arrived`) jo answers order me lautaye.
