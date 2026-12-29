**`int byPoints(const void *a, const void *b)` likho**, jo `struct Student { int roll; int points; };` ke array par `qsort` ka comparator hai.

Order: zyada points pehle; barabar points par chhota roll pehle. `n` students hain, aur points koi bhi value ho sakti hai jo `int` mein aati hai, bahut negative ya bahut badi.

Aas paas ka program students padhta hai, tumhare comparator ke saath `qsort` call karta hai aur list print karta hai.
