**Island `1` se island `n` tak jaane ke liye kam se kam boardings batao.** Agar mumkin nahi, to jawab `-1` hai.

- `n` islands aur `L` boat lines hain. Line alag alag islands ki list hai, **chalne ke order me**.
- List ke kisi bhi island par chadh sakte ho aur usi list ke **kisi bhi baad wale** island par utar sakte ho. Naav kabhi wapas nahi chalti.
- Naavein din bhar chalti hain, to chhootne ka darr nahi.
- Har baar chadhna **ek boarding** hai, chahe kitni bhi door jao.

`fewestBoats(n, lines)` likho (Python aur C me: `fewest_boats`). `lines` ki har entry ek boat line hai: uske islands chalne ke order me. C starter saari lines ek array `list` me deta hai, jahan line `i`, `first[i]` se shuru hoti hai aur `first[i + 1]` se pehle khatam.
