**`q` values `x` me se har ek ke liye wo sabse chhota number batao jo bit pattern `p` se match kare aur `x` se kam na ho, ya `-1` agar aisa koi nahi.**

`p` `L` lambai ki string hai jisme `0`, `1` aur `?` hain. Sabse baayan character sabse bada bit hai. `0` aur `1` fix bits hain, aur `?` koi bhi digit ho sakta hai. Number tab match karta hai jab uska `L`-digit binary roop (aage zeros chalenge) `p` me fit ho.

Function `firstTokens(p, q, x)` likho (Python aur C me: `first_tokens`) jo `q` jawab kram me lautaye.
