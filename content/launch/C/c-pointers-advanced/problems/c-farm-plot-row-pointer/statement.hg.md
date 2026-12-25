School farm ek plot hai jisme `rows` rows hain aur har row mein `5` kyaariyan, har kyaari mein kuch paudhe. Program ise `int plot[rows][5]` ki tarah rakhta hai. Wo har row ka, har column ka aur poore plot ka total bhi rakhta hai, taaki koi bhi turant print ho sake.

**Ye do functions likho.** Dono ko plot `int (*plot)[5]` ki tarah milta hai.
- `void first_count(int (*plot)[5], int rows, int row_total[], int col_total[], int *all)` jaisa plot hai uske totals bharta hai. Call ke waqt saare totals `0` hote hain.
- `void replant(int (*plot)[5], int rows, int r, int c, int v, int row_total[], int col_total[], int *all)` row `r`, column `c` (dono `0` se) wali kyaari mein `v` paudhe karta hai aur har total sahi rakhta hai.

Program padhta hai, inhe call karta hai aur tumhare totals se print karta hai. Badlaav bahut hain.
