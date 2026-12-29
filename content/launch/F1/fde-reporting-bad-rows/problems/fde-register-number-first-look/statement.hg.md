"Hamare saare register number ek jaise hain," head clerk kehte hain, "teen letters, ek slash aur chaar digits." Tum seekh chuke ho ki aise vaakya se rule nahi likhte. Pehle poora column dekhte ho.

**`profile(cells, first_row, empty_words, rare)` likho.** `cells` upar se neeche tak column hai. Cell ek text hai, ek whole number (spreadsheet ne bana diya) ya `None`. `first_row` sheet mein `cells[0]` ka row number hai.

Cell ko aise padho:

- Number ko uske digits ka text maano, yaani `118` aur `"118"` ek hi value hain.
- Shuru aur ant ke spaces hatao.
- `None`, sirf spaces wala text, aur `empty_words` ka koi bhi text **khaali** hai. `empty_words` ke liye bade ya chhote letters se fark nahi padta, aur uske shabd chhote letters mein diye hain. Baaki saare cells **bhare** hain.

Value ki **shape** mein har character ka ek nishaan hai: digit `0` se `9` ke liye `9`, letter `A` se `Z` ke liye `A`, letter `a` se `z` ke liye `a`, ASCII ke bahar ke har character ke liye `*`. Baaki har character waisa hi rehta hai. `KVM/0118` ki shape `AAA/9999` hai.

Ek dict return karo:

- `filled`, `empty`: kitne cells bhare aur kitne khaali hain;
- `different`: bhare cells mein kitni alag values hain (yahan bade aur chhote letters se fark **padta** hai);
- `spaced`: kitne bhare cells ke shuru ya ant mein space tha;
- `shapes`: har shape ka ek `[shape, count, example]`, sabse badi ginti pehle, barabar ho to shape ke text se, Python ke kram mein. Example us shape ki pehli value hai;
- `look`: un bhare cells ke row numbers jinki shape rare hai, upar se neeche. Shape rare hai jab uski ginti bhare cells ke `rare` percent se **kam** ho.
