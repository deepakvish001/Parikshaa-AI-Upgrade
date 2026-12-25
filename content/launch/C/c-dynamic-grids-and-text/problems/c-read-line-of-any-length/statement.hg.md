School apni sports day commentary line by line type karta hai. Line khaali ho sakti hai, kuch letters ki, ya **100000 characters tak** lambi.

**`char *read_line(void)` likho.** Ye standard input se agli line padhta hai aur use `malloc` ya `realloc` wale block mein string bana kar return karta hai, newline ke bina. Jab koi input bacha hi na ho, to `NULL` return karta hai. Jaise line badhe, block bhi badhao.

Iske aas paas ka program likha hua hai. Wo tab tak lines padhta hai jab tak sirf `.` wali line na aaye, agli line padhte waqt pichhli line rakhta hai, aur tumhara return kiya har block free karta hai.
