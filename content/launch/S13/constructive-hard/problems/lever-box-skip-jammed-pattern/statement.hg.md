Channapatna ka ek toy maker `n` levers wala puzzle box banata hai. Har lever neeche ya upar hota hai. Ek **pattern** ek number ki tarah likha jaata hai: lever `i` upar ho to `2^(i-1)` jodta hai, neeche ho to `0`. Isliye patterns `0` se `2^n - 1` tak hain.

Ek pattern, `f`, box ko jam kar deta hai aur kabhi nahi aana chahiye. Box test karne ke liye wo pattern `a` se shuru karta hai aur **ek baar me ek lever** palatta hai. `f` ke alawa har pattern **theek ek baar** aana chahiye, aur aakhri pattern `b` hona chahiye.

**Aise test ke patterns kram se print karo, ya `-1` agar aisa koi test nahi hai.**

Function `leverWalk(n, a, b, f)` likho (Python aur C me: `lever_walk`) jo patterns lautaye.
