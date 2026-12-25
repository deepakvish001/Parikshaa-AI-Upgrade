Hostel laundry beds ko `book` object mein likhta hai: key bed number hai, value kapdon ki ginti. Bed kapde gine jaane se **pehle** bhi list ho sakta hai; tab uski value `undefined` hoti hai.

**`runLaundry(book, ops)` likho.** `book` shuru mein khaali hai. Har op inme se ek hai:

- `["list", bed]`: bed `undefined` value ke saath list hota hai. Listed bed ke paas jo hai wahi rehta hai.
- `["count", bed, x]`: bed ki value `x` hoti hai, aur list na ho to list ho jaata hai.
- `["leave", bed]`: bed `book` se **hata** diya jaata hai.
- `["ask", bed]`: bed listed na ho to answer `"gone"`, listed ho par gina na ho to `"waiting"`, warna ginti.

Ye `ask` ops ke answers ka array return karta hai, aur `book` ko hi badalta hai. Program answers print karta hai, phir `book` ki keys ki ginti.
