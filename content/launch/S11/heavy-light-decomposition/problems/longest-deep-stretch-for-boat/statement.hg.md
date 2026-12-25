Ek delta canal network me `n` junctions tree ki tarah jude hain, junction `1` headworks par. Junction `i` se junction `parent[i]` wali nahar me paani `depth[i]` centimetre gehra hai.

Ek survey naav, jise `d` centimetre paani chahiye, junction `u` se junction `v` tak ikloute raaste par le jaayi jaati hai. Wo nahar me tabhi tair sakti hai jab uski gehrai kam se kam `d` ho; baaki naharein cart par paar karni padti hain. **Har query `(u, v, d)` ke liye raaste par lagataar naharon ki wo sabse badi ginti print karo jinme naav tair sakti hai.**

Function `longestStretch(n, parent, depth, queries)` likho (Python aur C me: `longest_stretch`) jo jawab kram se lautaye.
