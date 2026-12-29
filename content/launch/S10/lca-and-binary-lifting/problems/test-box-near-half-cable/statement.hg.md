Har query ke liye `u` se `v` ke raaste ka wo pole nikaalo jo cable length ke hisaab se beech ke sabse paas ho.

`n` poles hain. Pole `1` substation par hai. Har doosre pole `i` ki `length[i]` metre ki ek cable pole `parent[i]` tak hai, jo pole `1` ke ek kadam paas hai.

Jawab **route ka pole** hona chahiye (`u` aur `v` bhi ginte hain). **Wo pole chuno jahan se `u` tak aur `v` tak ki cable doori jitni ho sake barabar ho.** Do poles barabar achhe hon to `u` ke paas wala lo.

`q` queries hain. Function `testPoles(n, parent, length, queries)` likho (Python aur C me: `test_poles`) jo har query ka ek pole lautaye.
