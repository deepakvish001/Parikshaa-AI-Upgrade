**Test ke patterns kram se print karo, ya `-1` agar aisa koi test nahi hai.**

- Box me `n` levers hain, har ek neeche ya upar. Ek **pattern** ek number hai: lever `i` upar ho to `2^(i-1)` jodta hai, neeche ho to `0`. Isliye patterns `0` se `2^n - 1` tak hain.
- Test pattern `a` se shuru hota hai aur **ek baar me ek lever** palatta hai.
- Pattern `f` box ko jam kar deta hai aur kabhi nahi aana chahiye.
- `f` ke alawa har pattern **theek ek baar** aana chahiye, aur aakhri pattern `b` hona chahiye.

Function `leverWalk(n, a, b, f)` likho (Python aur C me: `lever_walk`) jo patterns lautaye.
