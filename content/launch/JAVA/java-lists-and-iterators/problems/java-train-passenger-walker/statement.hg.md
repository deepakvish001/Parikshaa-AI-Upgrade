`Rake implements Iterable<Integer>` likho, jo `c` coaches ke passengers ko coach dar coach ek-ek karke chale. `Rake(int[][] coaches)` mein har coach ke passengers ki ages seat order mein; kuch coaches khaali.

Har `iterator()` call naya walker deti hai jo pehle passenger se shuru aur apne aap chalta hai. `hasNext()` use na hilaaye. Koi na bache to `next()` `NoSuchElementException` throw kare.

Program chalata hai:
- `F k`: naya walker `k` tak ages print karta hai. Pehle khatam ho to program `next()` ek baar aur call karke `END` print karta hai.
- `T k`: do naye walkers `a` aur `b`. `k` rounds mein har baar `a` ek passenger aur phir `b` do leta hai. Khaali walker `-` deta hai.

Ant mein `for`-each loop passengers ki ginti aur ages ka sum print karta hai.
