Har product ke liye batao ki customer use maange to kya milta hai.

- `n` products hain. Har product `i` ka ek tay **substitute** `s_i` hai, jo `i` khud bhi ho sakta hai. Kuch products stock me hain.
- Product `i` ki request par: stock me ho to wahi bheja jaata hai. Nahi to substitute check hota hai, aur aise hi aage.
- Kabhi ye hamesha ghoomta rehta hai. Baar baar check hone wale products ek **loop** banate hain.

**Har product `i` ke liye bheje jaane wale product ka number lautao, ya kuch kabhi na mile to loop ke products ki ginti minus me.**

Function `finalItem(n, s, stock)` likho (Python aur C me: `final_item`) jo ye `n` numbers lautaye.
