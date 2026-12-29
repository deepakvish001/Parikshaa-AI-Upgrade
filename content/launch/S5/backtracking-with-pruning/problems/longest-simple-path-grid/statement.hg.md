Grid par `S` se `E` tak ki sabse lambi walk dhoondho jo kisi tile par do baar na chale.

`#` tiles par nahi chal sakte. Ek step me neeche, left, right ya upar jaate ho. `E` par pahunchte hi walk khatam. Uski **lambai** us par tiles ki ginti hai, `S` aur `E` samet; `E`, `S` ke bagal me ho to walk ki lambai `2` ho sakti hai.

**`S` se `E` tak ki sabse lambi walk ki lambai print karo. `E` tak na pahunch sako to `-1` print karo.**

Recursive function `walk(p, length)` likho:

- walk me `length` tiles hain, wo tile `p` par hai, aur uske tiles used mark hain;
- `p` `E` ho to best lambai update karke return;
- warna flood fill se `p` se pahunchne wale free tiles gino; `E` unme na ho, ya `length` plus wo ginti ab tak ke best se zyada na ho, to ruk jao;
- warna free tiles par chaaron moves try karo: mark, `walk` call, unmark.

`p` ko pair `(r, c)` ya ek number ki tarah rakho. Zyada se zyada `36` tiles khule hain (`.` ke saath `S` aur `E`), to recursion zyada se zyada `36` gehri.
