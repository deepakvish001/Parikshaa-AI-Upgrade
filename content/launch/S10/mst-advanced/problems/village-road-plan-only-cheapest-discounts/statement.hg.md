Ek block ke pahadi gaon `1` se `n` tak numbered hain. Survey me `m` possible sadkein hain, har ek ka ek price. Panchayat apna **plan** chun chuki hai: list ki pehli `n - 1` sadkein. Plan saare gaon jodta hai, par zaroori nahi ki wo sabse sasta tareeka ho.

Network matlab list ki koi bhi `n - 1` sadkein jo saare gaon jodti hain. Uski cost prices ka sum hai. Panchayat chahti hai ki uska plan **har doosre network se strictly sasta** ho. Contractor kisi bhi **plan** wali sadak ka price kisi bhi whole number se ghata sakta hai, `0` tak. Baaki sadkon ke price badal nahi sakte, aur koi price badh nahi sakta.

**Sabse kam total kitna ghatana padega, wo batao.**

Function `discountTotal(n, m, u, v, w)` likho (Python aur C me: `discount_total`). Sadak `i` gaon `u[i]` aur `v[i]` ko jodti hai aur uska price `w[i]` hai.
