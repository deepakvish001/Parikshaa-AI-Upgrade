**Gino ki kitne sticker kat-te hain: repeated word `s` ke pehle `N` letters me word `t` ki left se li gayi non-overlapping copies.**

- Roll par word `s` baar baar bina gap ke likha hai: `s s s ...`.
- Sirf pehle `N` letters dekhe jaate hain.
- Tum unhe left se padhte ho. Jaise hi abhi tak use na hue letters me `t` ki poori copy dikhti hai, use ek sticker ki tarah kaat liya jaata hai.
- Phir tum **cut ke theek baad wale letter se** aage badhte ho, to do stickers me koi letter common nahi hota.

Function `countCuts(s, t, N)` likho (Python aur C me: `count_cuts`) jo ye ginti lautaye.
