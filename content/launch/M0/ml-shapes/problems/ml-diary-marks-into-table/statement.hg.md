Ek teacher diary mein marks ek lambi line mein likhti hai. Wo **child by child** chalti hai: pehle child 0 ke saare marks, phir child 1 ke saare marks, aur aise hi aage. Har child ke liye subjects ka kram ek hi rehta hai.

Office ko aisi table chahiye jisme **har subject ki ek row** ho aur **har child ka ek column**. Uska shape `(subjects, children)` hai.

Jaise, 2 subjects ke saath diary ki line `50 60 70 80` ka matlab hai: child 0 ko 50 aur 60 mile, child 1 ko 70 aur 80. Table ye hai

| | child 0 | child 1 |
|---|---|---|
| subject 0 | 50 | 70 |
| subject 1 | 60 | 80 |

**`diary_to_table(marks, subjects)` likho.** `marks` 1-D array hai (numbers ki ek line, shape `(n,)`), aur `subjects` subjects ki ginti hai. Bachchon ki ginti nahi di gayi, par `n` hamesha `subjects` ka multiple hota hai. Table return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
