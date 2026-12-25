Ek river delta me `n` sluice junctions hain, jo naharon se ek tree ki shape me jude hain. Junction `1` headworks hai. Baaki har junction `i` se ek nahar junction `parent[i]` tak upar jaati hai, aur us nahar ki chaudai `width[i]` hai.

Junction `a` se junction `b` tak ka **release** un dono ke beech ke ikloute raaste ki saari naharein use karta hai. Gaad se chaudai badalti rehti hai, aur engineer releases ke jode bhi plan karta hai. Queries ko kram se process karo:

- `1 i w`: `i` aur `parent[i]` ke beech ki nahar ki chaudai `w` ho jaati hai.
- `2 a b c d`: **un naharon me sabse chhoti chaudai print karo jo dono releases use karte hain**, `a` se `b` wala aur `c` se `d` wala. Agar koi nahar dono me nahi hai to `-1` print karo.

Function `sharedNarrowest(n, parent, width, queries)` likho (Python aur C me: `shared_narrowest`) jo type 2 queries ke jawab kram se lautaye.
