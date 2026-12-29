`n` lots **ek hi tarazu** par tolne hain, ek ke baad ek, minute `0` se, jis bhi kram me tum chaho. Lot `i` ko `t[i]` minute lagte hain, aur uska truck minute `d[i]` par nikalna hai.

Tum helpers kiraye par le sakte ho:

- lot `i` par har bachaya hua minute `c[i]` rupaye ka hai, aur us par zyada se zyada `s[i]` minute bach sakte hain;
- har lot ke liye `0` se `s[i]` tak koi bhi poore minute khareed sakte ho;
- kul kharch `B` rupaye se zyada nahi hona chahiye.

Jo lot minute `f` par khatam hota hai wo `max(0, f - d[i])` minute late hai. **Saare lots me sabse badi lateness kam se kam kitni ho sakti hai, wo batao.**

Function `leastLate(budget, t, d, s, c)` likho (Python aur C me: `least_late`) jo ye number lautaye.
