`m` pages wale do registers ke **teen functions likho**, har page par ek number. `main` dono ka pointer rakhta hai: `int *desk` aur `int *cupboard`.

- `void swap_books(int **desk, int **cupboard, int m)`: iske baad desk wala register wo hai jo cupboard mein tha, aur ulta bhi.
- `int *page_of(int *book, int m, int i)` page `i` ka pointer deta hai (pages 1 se `m` tak), aur aisa page na ho to `NULL`.
- `int add_to(int *cell, const int *amount)` agar `cell` `NULL` hai to `0` return karta hai. Warna `*amount` ko `*cell` mein jodta hai aur `1` return karta hai.

Swaps bahut baar aa sakte hain, aur registers mote hain.
