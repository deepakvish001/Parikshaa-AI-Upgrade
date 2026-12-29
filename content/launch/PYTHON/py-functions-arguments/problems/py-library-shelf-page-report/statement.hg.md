Aise library shelves ki report banao jin par kitni bhi books ho sakti hain.

**Do functions likho.**

- `shelf_report(shelf, *pages)`: `shelf` shelf ka naam hai, aur aage ka har argument ek book ke pages hain. **Tuple return karo** `(shelf, books, total, thickest)`. Bina books wali shelf ke liye `total` aur `thickest` `0` hain.
- `combined(*shelves)`: har argument ek shelf ke page counts ki list hai. In sab books ka milakar `shelf_report` return karo, naam `ALL` rakh kar.

Aas paas ka program likha hua hai.
