Ek library har kitaab ki late fine uske **book code** ke saamne likhti hai. Nayi kitaabon ke code positive hain, purani reference kitaabon ke code negative. Librarian din bhar fine badalta, padhta aur kaatta hai.

**Class `FineBook` banao jo har code ke liye ek fine rakhe.** Ready-made map lene ke bajaye store khud banao.

- `put(code, fine)` `code` ki fine save karta hai. Pehle save thi wo fine lautata hai, ya `-1` agar koi nahi thi.
- `get(code)` save ki hui fine lautata hai, ya `-1`.
- `remove(code)` entry kaat deta hai aur uski fine lautata hai, ya `-1` agar entry thi hi nahi.

Constructor kuch nahi leta. Program operations padhta hai, tumhari class ko call karta hai aur har call ka jawab print karta hai.

C me functions `book_put`, `book_get`, `book_remove` hain.
