Ek shelf me `cap` slots hain. Aman **left** sire se aur Bilal **right** sire se, beech ki taraf, books ka stack lagata hai. `q` commands process karo:

- `put A x` ya `put B x`: book `x` us aadmi ke dher par rakho. Jawab `OK`, ya kahin slot khaali na ho to `FULL` (kuch nahi badalta);
- `take A` ya `take B`: us aadmi ki sabse nayi book lo. Jawab uska number, ya `EMPTY`.

Ek aadmi aadhe se bahut zyada use kar sakta hai: shelf tabhi full hai jab **saare** `cap` slots me books hon.

**Har command ka jawab print karo.**

Dono stacks ke liye size `cap` ka **ek** array `a` use karo, counts `sa` aur `sb` ke saath. `putBook(side, x)` aur `takeBook(side)` likho (Python aur C me: `put_book`, `take_book`), jahan `side` Aman ke liye `0` aur Bilal ke liye `1` hai. Full hone par `putBook` `false`; us side par book na ho to `takeBook` `-1`. Dono O(1) hon.
