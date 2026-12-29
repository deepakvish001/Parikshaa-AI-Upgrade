Array `a[1], a[2], …, a[n + 1]` me `n + 1` roll numbers hain, har ek `1` se `n` tak. **Theek ek roll number** do ya zyada baar aata hai; wo bahut baar aa sakta hai, aur kuch doosre numbers gayab ho sakte hain. **Har array ke liye repeat hone wala number print karo.**

`findRepeat(a, n)` function likho (Python aur C me: `find_repeat`) jo use lautaaye.

- Array ko na badlo na uska order, aur sirf `O(1)` extra memory use karo. Judge ye do rules check nahi kar sakta, isliye tum par bharosa hai; editorial batata hai ye kyun zaroori hain.

Idea: slip `i` ko slip `i` se slip `a[i]` tak ka **arrow** samjho, linked list ke `nxt` jaisa. Arrows follow karne par chain banti hai jo loop me khatam hoti hi hai. Same number wali do slips **same** slip ko point karti hain. Koi slip slip `n + 1` ko point nahi karti.
