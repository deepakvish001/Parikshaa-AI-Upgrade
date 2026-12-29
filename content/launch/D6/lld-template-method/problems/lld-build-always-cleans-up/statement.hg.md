**Base class `Build` aur uski kism `LibraryBuild` aur `QuickBuild` likho**: fixed steps wala run, jisme kuch steps skip ho sakte hain, aur ek safaai jo hamesha hoti hai.

`Build` ke ye methods hain:

- `run()` steps `fetch`, `compile`, `test`, `pack` se isi kram mein guzarta hai. Jab kisi step ki baari aaye, usse pehle nahi, tab wo us naam ke saath `skips(step)` poochhta hai. Jawab true ho to step call nahi hota; warna ek baar call hota hai.
- `fetch()`, `test()` aur `clean()` `Build` mein kuch nahi karte; kism inhe likh sakti hai. `compile()` aur `pack()` khule hain; har kism ko likhne hain.
- `skips(step)` `Build` mein false kehta hai; kism ise likh sakti hai.

Step throw karke fail hota hai (Python `ValueError`, Java `IllegalArgumentException`, C++ `invalid_argument`, JavaScript `Error`). Phir baad ke kisi step ke baare mein na poochha jaata hai na wo call hota hai. **`clean()` har run ke ant mein ek baar call hota hai**, success ke baad bhi aur failure ke baad bhi. Uske baare mein `skips` kabhi nahi poochha jaata.

`run()` khud kabhi throw nahi karta. Wo return karta hai:

- `ok` jab kuch fail nahi hua
- `failed-<step>` pehle fail hue step ke liye, chahe `clean()` bhi fail ho
- `failed-clean` jab sirf `clean()` fail hua

Ek build dobara run ho sakta hai, aur tab naye sire se shuru hota hai.

Dono kism ko ek `log` milta hai; uska method `add(word)` diya hua hai:

- `LibraryBuild(log)`: `compile`, `test`, `pack` aur `clean` log mein apna apna naam jodte hain.
- `QuickBuild(log)`: ek `LibraryBuild` jo `test` skip karta hai.

Program tumhare `Build` ko apni kism se extend karta hai.
