Ek archive ki shelving `n` racks ka tree hai. Rack `1` gate par hai, aur rack `i > 1` rack `parent[i]` se laga hai. Har rack me year mark `year[i]` wale papers ka ek box hai.

Do racks ke beech ka **walk** unke path ke links ki ginti hai. Boxes ka pair **well placed** hai agar unke beech ka walk unke year marks ke fark se **kam nahi**: `walk(a, b) ≥ |year[a] - year[b]|`.

Rack `v` ka **bay** `v` aur uske neeche ke saare racks hain.

**Har rack `v` ke liye uske bay ke alag boxes ke un unordered pairs ko gino jo well placed hain.** Walk hamesha shelving par hota hai aur bay ke andar hi rehta hai.

Function `farEnoughPairs(n, parent, year)` likho (Python aur C me: `far_enough_pairs`) jo racks `1, 2, ..., n` ke counts de.
