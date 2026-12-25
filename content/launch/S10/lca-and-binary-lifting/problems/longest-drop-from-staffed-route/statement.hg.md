Ek bijli board ke `n` poles power lines se aise jude hain ki kinhi do poles ke beech theek ek hi raasta hai. Pole `1` substation hai. Baaki har pole `i` se pole `parent[i]` tak `length[i]` metre ki line hai.

Aandhi wale din board pole `a` se pole `b` tak ke **route ke har pole** par ek lineman khada karta hai, dono ends milakar. Jab kisi pole ki bijli jaati hai, to sabse paas wala khada lineman lines par chalkar wahan jaata hai.

**Har plan `(a, b)` ke liye batao ki network ke kisi pole tak sabse lambi kitni walk lag sakti hai.** Yaani har pole ki route ke sabse paas wale pole se doori lo, aur un dooriyon me sabse badi batao. Saare plans ek doosre se alag hain.

Function `longestReach(n, parent, length, a, b)` likho (Python aur C me: `longest_reach`) jo har plan ke liye ek number lautaye.
