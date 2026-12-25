`n` voting booths ek circle me hain, number `1` se `n`. Booth `n` ke baad phir booth `1` aata hai. Booth `i` par `a_i` voters ki line hai jo usi booth ke hain, aur **har booth zyada se zyada `c` voters** ka vote le sakta hai.

Voter apne booth par vote de sakta hai, ya **clockwise** zyada se zyada `d` booths aage chal kar wahan vote de sakta hai. To booth `n` ka voter `d = 1` par booth `n` ya booth `1` use kar sakta hai.

Lines `q` baar badalti hain: har badlav `j x` se `a_j = x` ho jaata hai aur aage ke badlavon me bhi rehta hai.

**Har badlav ke baad wo sabse chhota `d` batao jisme har voter vote de sake.** Agar koi `d` kaam nahi karta to jawab `-1` hai.

Function `shortestWalks(n, c, a, changes)` likho (Python aur C me: `shortest_walks`) jo `q` jawab lautaye.
