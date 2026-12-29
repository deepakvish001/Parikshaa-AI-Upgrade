Customer orders se monthly retention table banao.

`df` me columns `user` aur `date` (text, jaise `2024-03-09`) hain. Rows **kisi order me nahi** hain, aur ek customer kai baar order kar sakta hai, ek din me do baar bhi.

Customer ka **joining month** uske sabse pehle order ka calendar month hai. Same joining month wale saare customers ek group banate hain. Kisi group ke liye month `i` wo calendar month hai jo joining month ke `i` mahine baad aata hai.

**`retention(df, k)` likho.** Har group ki ek row wala **DataFrame return karo**, **sabse purana joining month pehle**, in columns ke saath:

- `month`: joining month text me, jaise `2024-03`.
- `size`: group me customers ki ginti.
- `1`, `2`, ..., `k` (column ke naam integers hain): group ka wo hissa, 0 se 1 ke beech, jisne month `i` me kam se kam ek order kiya. Agar month `i` **poore `df` ke sabse naye order wale month ke baad** hai, to value missing (NaN) hai. Jo month aa chuka hai par group ka koi order nahi, wo `0` hai.

Jin mahino me koi join nahi hua unki row nahi hoti. Program shares ko 4 decimals ke saath aur missing value ko `NaN` print karta hai.
