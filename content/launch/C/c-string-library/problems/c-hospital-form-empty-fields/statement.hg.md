**Function `int split_fields(char *line, char *field[])` likho.** `line` ko usi jagah `|` wale fields mein kaato: jahan har `|` tha wahan `'\0'` rakho, `field[i]` mein `line` ke andar field `i` ke shuru ka pointer rakho, aur fields ki ginti return karo.

`b` bars wali line mein hamesha `b + 1` fields hote hain. Unme se kuch khaali ho sakte hain, pehla aur aakhri bhi. Khaali line mein ek khaali field hota hai.

`main` forms padhta hai aur tumhare fields print karta hai. Wo likha hua hai.
