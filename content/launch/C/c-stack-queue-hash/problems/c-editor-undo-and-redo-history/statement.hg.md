Ek nurse purane ward computer par note type karti hai. Note chhote letters ki line hai, shuru mein khaali. Computer undo kar sakta hai, par **zyada se zyada `h` changes** yaad rakhta hai.

- `A c` letter `c` ant mein jodta hai. Ye ek change hai.
- `D` aakhri letter hatata hai. Ye ek change hai. Khaali note par kuch nahi hota aur ye change nahi ginta.
- `U` sabse naya yaad kiya change wapas leta hai. Kuch yaad na ho to kuch nahi hota.
- `R` jo change aakhri mein undo hua tha use dobara karta hai. Redo karne ko kuch na ho to kuch nahi hota.
- `P` note ki length aur aakhri letter poochta hai.

Naye change ke baad kuch redo nahi ho sakta. Agar naya change yaad wale changes ko `h + 1` bana de, to **sabse purana bhula diya jaata hai**: wo note mein rehta hai par ab undo nahi hota.

**`addLetter`, `removeLetter`, `undo` aur `redo` likho.** Har ek `Editor *e` leta hai (aur `addLetter` letter `c` bhi). Struct diya hai, `note` aur `len` ke saath jo program print karta hai; tum fields jod sakte ho.
