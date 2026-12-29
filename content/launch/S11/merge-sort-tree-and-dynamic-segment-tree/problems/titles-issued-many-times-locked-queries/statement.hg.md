Register me `n` entries hain, aur entry `i` me title code `titles[i]` hai. Entries ke kisi hisse me koi title **demand me** hai agar wo wahan kam se kam `m` baar aata hai; `m` poore input ke liye fixed hai. **Entry `l` se `r` wale har sawaal ke liye batao ki kitne alag titles demand me hain.**

Har sawaal pichhle jawab se **lock** hai:

- Tumhe do numbers `x` aur `y` milte hain, aur asli ends `l = x XOR last` aur `r = y XOR last` hain.
- `last` pichhla jawab hai, aur pehle sawaal ke liye `0`.

Function `popularTitles(titles, m, asks)` likho (Python aur C me: `popular_titles`), jahan har sawaal `(x, y)` hai. Ye jawab order me lautata hai.
