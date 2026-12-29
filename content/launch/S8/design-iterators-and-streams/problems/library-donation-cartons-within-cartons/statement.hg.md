Ek ke andar ek rakhe cartons se kitaabein ek-ek karke padho, aur chaaho to abhi wala carton phenk do.

Carton `1` sabse bahar wala hai. Har carton me cheezon ki ek line hai: kitaab (positive code) ya doosra carton (carton `j` ko `-j` likhte hain). Kitaabein order me padhi jaati hain: line aage se dekho, aur koi carton mile to agli cheez se pehle uske andar ka sab khatam karo. Carton khaali bhi ho sakta hai.

**Class `CartonReader` likho,** jo saare cartons ki lines se bani ho:

- `has_next()` (C++, Java, JavaScript: `hasNext`): kya koi kitaab abhi baaki hai?
- `next()`: agli kitaab ka code lautata hai aur use khatam maanta hai, ya koi na ho to `-1`.
- `skip()`: wo carton lo jisme agli kitaab **seedhe** rakhi hai, aur usme abhi bacha sab kuch, andar ke cartons samet, phenk do. `1` lautata hai, ya agli kitaab na ho to `0`. Carton `1` me skip karne par sab kuch phenk diya jaata hai.

Program har operation ka ek jawab print karta hai; `has_next` `1` ya `0`. C me `reader_new`, `reader_has_next`, `reader_next` aur `reader_skip` likho.
