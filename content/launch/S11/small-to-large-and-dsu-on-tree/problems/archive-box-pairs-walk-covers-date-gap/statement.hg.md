Racks `n` nodes ka tree banate hain: rack `1` root hai, aur rack `i > 1` rack `parent[i]` se laga hai. Har rack me saal `year[i]` ka ek box hai. **Har rack `v` ke liye uske bay ke alag boxes ke un unordered pairs ko gino jo well placed hain.**

- `v` ka **bay** `v` aur uske neeche ke saare racks hain.
- Do racks ke beech ka **walk** unke path ke links ki ginti hai.
- Pair **well placed** hai agar `walk(a, b) ≥ |year[a] - year[b]|`.

Function `farEnoughPairs(n, parent, year)` likho (Python aur C me: `far_enough_pairs`) jo racks `1, 2, ..., n` ke counts de.
