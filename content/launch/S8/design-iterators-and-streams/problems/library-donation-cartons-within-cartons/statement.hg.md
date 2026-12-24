Ek library ko bada daan milta hai. Carton `1` sabse bahar wala hai. Har carton me cheezon ki ek line hai, aur har cheez ya to kitaab hai (positive code) ya doosra carton (carton `j` ko `-j` likhte hain). Kitaabein reading order me catalogue hoti hain: carton ki line aage se dekho, aur koi carton mile to line ki agli cheez se pehle uske andar ka sab khatam karo. Carton khali bhi ho sakta hai.

Librarian ko ye bhi dikh sakta hai ki jis carton me wo kaam kar rahi hai wo paani se kharab hai. Tab wo usme abhi bachi har cheez phenk deti hai.

**Class `CartonReader` likho,** jo saare cartons ki lines se bani ho:

- `has_next()` (C++, Java, JavaScript: `hasNext`): kya koi kitaab abhi catalogue honi baaki hai?
- `next()`: agli kitaab ka code lautata hai aur use catalogue karta hai, ya koi na ho to `-1`.
- `skip()`: wo carton lo jisme agli kitaab **seedhe** rakhi hai, aur usme abhi bacha sab kuch, andar ke cartons samet, phenk do. `1` lautata hai, ya agli kitaab na ho to `0`. Carton `1` me skip karne par sab kuch phenk diya jaata hai.

Program har operation ka ek jawab print karta hai; `has_next` `1` ya `0` print karta hai. C me `reader_new`, `reader_has_next`, `reader_next` aur `reader_skip` likho.
