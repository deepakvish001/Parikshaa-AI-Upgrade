**`profile(cells, first_row, empty_words, rare)` likho**: poore column ko uski values ki shapes se batao, aur un rows ko dikhao jo alag lagti hain.

Head clerk kehte hain ki saare register number ek jaise hain: "teen letters, ek slash aur chaar digits." Is vaakya se rule likhne se pehle column dekho.

`cells` upar se neeche tak column hai. Cell ek text, ek whole number ya `None` hai. `first_row` sheet mein `cells[0]` ka row number hai.

Cell ko aise padho:

1. Number uske digits ka text ban jaata hai, yaani `118` aur `"118"` ek hi value hain.
2. Shuru aur ant ke spaces hatao.
3. `None`, sirf spaces, aur `empty_words` ka koi bhi text **khaali** hai. `empty_words` chhote letters mein hain, aur unke liye bade letters se fark nahi padta. Baaki saare cells **bhare** hain.

Value ki **shape** mein har character ka ek nishaan hai: digit `0` se `9` ke liye `9`, letter `A` se `Z` ke liye `A`, letter `a` se `z` ke liye `a`, ASCII ke bahar ke har character ke liye `*`. Baaki har character waisa hi rehta hai. `KVM/0118` ki shape `AAA/9999` hai.

**Ek dict return karo**:

- `filled`, `empty`: kitne cells bhare aur kitne khaali hain;
- `different`: bhare cells mein kitni alag values hain (yahan bade letters se fark **padta** hai);
- `spaced`: kitne bhare cells ke shuru ya ant mein space tha;
- `shapes`: har shape ka ek `[shape, count, example]`, sabse badi ginti pehle, barabar ho to shape ke text se, Python ke kram mein. Example us shape ki pehli value hai;
- `look`: rare shape wale bhare cells ke row numbers, upar se neeche. Shape rare hai jab uski ginti bhare cells ke `rare` percent se **kam** ho.
