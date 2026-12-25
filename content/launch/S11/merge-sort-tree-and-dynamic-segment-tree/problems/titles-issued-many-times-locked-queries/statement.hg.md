Ek university library ke loan register me `n` entries hain, us order me jisme kitabein issue hui. Entry `i` me `titles[i]` hai, yaani issue hue title ka code.

Library us title ki extra copies khareedti hai jiski sach me demand ho. Entries ke kisi hisse me koi title **demand me** hai agar wo wahan kam se kam `m` baar aata hai. Number `m` poore input ke liye fixed hai.

Librarian register ke hisson ke baare me sawaal poochta hai. **Har hisse, entry `l` se `r`, ke liye batao ki kitne alag titles usme demand me hain.**

Har sawaal pichhle jawab se **lock** hai. Tumhe do numbers `x` aur `y` milte hain, aur asli ends `l = x XOR last` aur `r = y XOR last` hain. `last` pichhla jawab hai, aur pehle sawaal ke liye `0`.

Function `popularTitles(titles, m, asks)` likho (Python aur C me: `popular_titles`), jahan har sawaal `(x, y)` hai. Ye jawab order me lautata hai.
