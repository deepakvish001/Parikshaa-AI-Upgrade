Ek school library mein `1` se `b` tak numbered books hain. Student ek slip laata hai jisme chahiye wali books likhi hoti hain. Ek slip par zyada se zyada `limit` books ho sakti hain.

**Do functions likho.**

- `checkSlip(books, limit)` agar array `books` khaali ho to `new Error("empty slip")` **throw** karta hai, aur agar `limit` se zyada entries hon to `new Error("too many books")`. Warna kuch return nahi karta.
- `lendSlip(shelf, books, limit)` pehle `checkSlip` se slip check karta hai, phir slip ke order mein har book ke liye `shelf.lend(book)` call karta hai. Jab `shelf.lend` book nahi de sakta to wo **`Error` throw** karta hai. Pehle error par ruk jao. Agar saari books mil gayi to `"lent K"` return karo, warna `"stopped after K: MESSAGE"`, jahan `K` is slip se di gayi books ki ginti hai aur `MESSAGE` error ka message hai.

Error se pehle di gayi books student ke paas hi rehti hain. Shelf likha hua hai. Kind `1` ki request sirf `checkSlip` call karti hai; kind `2` ki request `lendSlip` call karti hai.
