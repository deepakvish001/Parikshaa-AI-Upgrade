Auction khatam ho gaya hai aur traders ki ek team ko `n` lots **ek hi tarazu** par tolne hain, ek ke baad ek, minute `0` se. Kram team khud chun sakti hai. Lot `i` ko `t[i]` minute lagte hain, aur uska truck minute `d[i]` par nikalna hai.

Team helpers kiraye par le sakti hai. Lot `i` par har bachaya hua minute `c[i]` rupaye ka hai, aur us par zyada se zyada `s[i]` minute bach sakte hain. Har lot ke liye tum `0` se `s[i]` tak koi bhi poore minute khareed sakte ho. Kul kharch `B` rupaye se zyada nahi hona chahiye.

Jo lot minute `f` par khatam hota hai wo `max(0, f - d[i])` minute late hai. **Saare lots me sabse badi lateness kam se kam kitni ho sakti hai, wo batao.**

Function `leastLate(budget, t, d, s, c)` likho (Python aur C me: `least_late`) jo ye number lautaye.
