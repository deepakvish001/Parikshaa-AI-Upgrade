Interface `Plate` (`long price()` aur `boolean ghee()`), har kisam ki plate ki ek class, aur class `Counter` mein `static Plate make(String kind, int qty)` likho.

| kind | `qty` ke order ka daam | `ghee()` ki ek call |
|---|---|---|
| `roti` | 7 har ek, par har 6-vi roti free | **har** roti ke liye 2 jodta hai (free wali bhi) |
| `rice` | 30 har ek | har ek ke 6 |
| `chai` | 12 har ek | allowed nahi |

`make` **nayi** plate deta hai, ya jo kisam mess nahi bechta uske liye `null`. Chai par `ghee()` `false` deta hai aur kuch nahi badalta; warna charge jod kar `true`. Ek plate par ghee kai baar lag sakta hai.

Program accepted orders ko token 1, 2, 3 aur aage deta hai, plates rakhta hai aur print karta hai.
