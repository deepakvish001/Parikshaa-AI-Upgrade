`n` junctions ek tree banate hain. Junction `1` headworks hai. Har doosre junction `i` se `parent[i]` tak ek nahar hai jiski chaudai `width[i]` hai.

`a` se `b` tak ka **release** un dono ke beech ke ikloute raaste ki saari naharein use karta hai. Queries:

- `1 i w`: `i` aur `parent[i]` ke beech ki nahar ki chaudai `w` ho jaati hai.
- `2 a b c d`: **un naharon me sabse chhoti chaudai print karo jo dono releases use karte hain**, `a` se `b` wala aur `c` se `d` wala. Koi nahar dono me na ho to `-1` print karo.

Function `sharedNarrowest(n, parent, width, queries)` likho (Python aur C me: `shared_narrowest`) jo type 2 queries ke jawab kram se lautaye.
