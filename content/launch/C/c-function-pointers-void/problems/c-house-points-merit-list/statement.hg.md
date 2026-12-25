Ek school `n` students ke house points rakhta hai. Fine total ko bahut negative aur prize bahut bada kar sakte hain: wo koi bhi value ho sakti hai jo `int` mein aati hai.

**`int byPoints(const void *a, const void *b)` likho**, jo `struct Student { int roll; int points; };` ke array par `qsort` ka comparator hai. Order: zyada points pehle; barabar points par chhota roll pehle.

Aas paas ka program students padhta hai, tumhare comparator ke saath `qsort` call karta hai aur list print karta hai.
