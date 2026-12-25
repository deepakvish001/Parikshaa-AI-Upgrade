Ek grocery app `n` products bechta hai. Har product `i` ka ek tay **substitute** `s_i` hai, jo khud `i` bhi ho sakta hai. Kuch products abhi stock me hain.

Jab customer product `i` maangta hai to app use check karta hai. Stock me ho to app wahi bhej deta hai. Na ho to app uske substitute par jaata hai aur use check karta hai, aur aise hi aage.

Kuch products ke liye app gol gol ghoomta rehta hai aur kabhi kuch nahi milta. Tab jin products ko wo baar baar check karta rehta hai wo ek **loop** banate hain.

**Har product `i` ke liye batao ki customer use maange to kya hota hai:** bheje gaye product ka number, ya kuch kabhi na mile to **loop ke products ki ginti, minus ke saath**.

Function `finalItem(n, s, stock)` likho (Python aur C me: `final_item`) jo ye `n` numbers lautaye.
