Ek line me `n` stations hain, number `1` se `n`. Tum minute `0` par station `1` se shuru karte ho. **Har station ke liye sabse jaldi wala minute nikalo jab tum wahan ho sakte ho**, ya `-1` agar wahan kabhi nahi pahunch sakte.

Do tarah se chal sakte ho:

- **Paidal.** Stations `i` aur `i + 1` ke beech ek footpath ho sakta hai jo `walk_i` minute leta hai, dono taraf. `walk_i = -1` ka matlab footpath nahi hai. `walk_n` hamesha `-1` hai.
- **Flying fox** (rassi wali slide). Station `i` par us station ki slide le sakte ho. Wo `cost_i` minute leti hai (intezaar samet), aur tum `low_i ≤ j ≤ high_i` wale **kisi bhi ek** station `j` par utar sakte ho. Wo ulti taraf nahi chalti, aur station `i` khud range me hona zaroori nahi.

Function `arrivalTimes(n, walk, cost, low, high)` likho (Python aur C me: `arrival_times`) jo ye `n` times lautaye.
