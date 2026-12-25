Ek purane bank ke neeche `n` kamre surango se jude hain. Kamra `1` entrance hai. Har doosre kamre `i` se ek surang upar `parent[i]` tak jaati hai, aur **kisi kamre se neeche jaane wali do se zyada surang nahi hain**.

Chori ka sona ek secret kamre me hai. Detective ke paas ek tracker dog hai: `ask(v)` kamre `v` se secret kamre tak ke raaste me surango ki ginti batata hai.

**Secret kamre ka number lautao.** Tum `ask` ko zyada se zyada `floor(log2 n) + 1` baar bula sakte ho (`n = 100` ke liye `7`); ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai.

Function `findRoom(n, parent)` likho (Python aur C me: `find_room`). Array `parent` 1 se indexed hai aur `parent[1]` `0` hai.
