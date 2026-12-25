Ek farm app se sabzi ke box bechta hai. Ek row batati hai ki customer `user` ne `date` par order kiya. Rows **kisi order mein nahi** hain, aur ek customer kai baar order kar sakta hai, ek din mein do baar bhi.

Customer ka **joining month** uske sabse pehle order ka calendar month hai. Same joining month wale saare customers ek group banate hain. Kisi group ke liye month `i` wo calendar month hai jo joining month ke `i` mahine baad aata hai.

**`retention(df, k)` likho.** `df` mein columns `user` aur `date` (text, jaise `2024-03-09`) hain. Har group ki ek row wala DataFrame return karo, **sabse purana joining month pehle**, in columns ke saath:

- `month`: joining month text mein, jaise `2024-03`.
- `size`: group mein customers ki ginti.
- `1`, `2`, ..., `k` (column ke naam integers hain): group ka wo hissa, 0 se 1 ke beech, jisne month `i` mein kam se kam ek order kiya. Agar month `i` **poore `df` ke sabse naye order wale month ke baad** hai, to value missing (NaN) hai. Jo month aa chuka hai par group ka koi order nahi, wo `0` hai.

Jin mahino mein koi join nahi hua unki row nahi hoti. Program shares ko 4 decimals ke saath aur missing value ko `NaN` print karta hai.
