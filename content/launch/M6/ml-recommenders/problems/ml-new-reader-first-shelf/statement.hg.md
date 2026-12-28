Ek district library ke darwaze par screen lagi hai. Jo member aaj hi bana hai usne abhi kuch borrow nahi kiya, isliye screen ko uski pasand ka kuch pata nahi. Wo aisi books dikhati hai jo baaki sabko achhi lagin.

Seedha average achha guide nahi hai: jis book ki ek hi rating hai aur wo 5 stars hai, wo us book ko hara degi jiski sau ratings hain aur average 4.8 hai. Isliye har book ko pehle `m` **khayali ratings** milti hain, har ek poori library ke average ke barabar:

$$\text{score}(b) = \frac{\text{sum}_b + m \cdot \mu}{\text{count}_b + m}$$

Yahan $\text{sum}_b$ aur $\text{count}_b$ book $b$ ki asli ratings ka sum aur ginti hain, aur $\mu$ **log ki saari ratings** ka average hai, har rating ka ek vote. Agar $\text{count}_b + m$ 0 hai, to score $\mu$ hai.

**`first_shelf(book, stars, n_books, m, k)` likho.** `book` aur `stars` barabar length ke 1-D integer arrays hain: rating number `r` ne book `book[r]` ko `stars[r]` stars diye. Books ke number 0 se `n_books - 1` tak hain, aur kuch ki ek bhi rating nahi ho sakti; unhe bhi dikhaya ja sakta hai.

Har score ko 9 decimals tak round karo. Sabse bade rounded score wali `k` books ke index return karo, sabse achhi pehle, aur unke scores bhi. Do scores barabar hon to chhota index pehle aata hai.
