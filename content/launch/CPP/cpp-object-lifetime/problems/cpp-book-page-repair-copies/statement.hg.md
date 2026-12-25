Class `Book` likhi hui hai. Usmein public members `int pages` aur `int torn` hain, aur ek static counter `Book::copies` jo har `Book` copy hone par badhta hai.

**Teen functions likho.** Har ek ko utni hi copy karni hai jitni uske kaam ko chahiye.

- `void repair(..., int k)`: asli book ke `k` tak phate pages jodo. `torn` `k` se ghatta hai, par 0 se neeche nahi.
- `int trial(..., int k)`: batao ki `k` pages jodne ke baad kitne phate pages bachenge, **asli book badle bina**. Ise book ki apni copy par kaam karna hai, isliye ye theek ek copy banata hai.
- `bool worse(...)`: do books milne par batao ki pehli mein doosri se zyada phate pages hain ya nahi. Ye kuch nahi badalta aur koi copy nahi banata.

Parameter types khud chuno; starter wale sirf placeholders hain. Program `repair(book, k)`, `trial(book, k)` aur `worse(a, b)` call karta hai, aur har request ke baad jawab aur `Book::copies` print karta hai.
