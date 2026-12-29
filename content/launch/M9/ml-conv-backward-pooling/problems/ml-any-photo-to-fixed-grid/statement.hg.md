Kisi bhi size ki photo ko `a` by `b` grid (`a · b` boxes) mein average karo, aur gradient wapas bhejo.

`x` `(C, H, W)` hai. Box row `i` (0 se) photo ki rows $⌊iH/a⌋$ se $⌈(i+1)H/a⌉$ se pehle tak leta hai; box column `j` $⌊jW/b⌋$ se $⌈(j+1)W/b⌉$ se pehle tak. $⌊\cdot⌋$ neeche round karta hai, $⌈\cdot⌉$ upar. Sizes poore na baantein to padosi boxes ek row ya column **share** karte hain. Grid photo se badi bhi ho sakti hai. `a = b = 1` par poori photo hi ek box hai.

Aage ki layers `g` `(C, a, b)` wapas bhejti hain: $g = \partial L / \partial out$.

**`pool_to_grid(x, g, a, b)` likho.** `out` `(C, a, b)` (averages) aur `dx` $= \partial L / \partial x$, `(C, H, W)`, return karo. Inputs ko mat badalna.
