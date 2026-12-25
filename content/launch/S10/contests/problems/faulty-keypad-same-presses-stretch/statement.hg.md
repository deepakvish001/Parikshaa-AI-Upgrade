Ek call centre har caller ke dabaye keys ko digits ki ek lambi string `s` me record karta hai. Floor ke test phones kharab hain: kharab phone har record hone wale digit me **wahi** number `k` (`0` se `9` tak) jodta hai, aur jod ka sirf aakhri digit rakhta hai. `k = 3` ho to presses `8 9 0` record hote hain `1 2 3`.

Position `a` se shuru hone wala `L` length ka stretch matlab digits `s[a..a+L-1]`. Barabar length ke do stretch **match** karte hain agar koi ek `k` pehle ko doosre me badal de.

`q` sawaalon me se har `(a, b)` ke liye **sabse bada `L` batao jiske liye `a` aur `b` se shuru hone wale `L` length ke dono stretch `s` ke andar hon aur match karein.** Positions `1` se shuru hoti hain. Dono stretch ek doosre par chadh sakte hain.

Function `longestSame(s, queries)` likho (Python aur C me: `longest_same`) jo har sawaal ka jawab order me lautaye.
