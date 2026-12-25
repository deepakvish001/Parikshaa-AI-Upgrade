Ek train (rake) mein `c` coaches hain. Har coach mein passengers ki umar seat ke order mein hai; kuch coaches khaali hain. Ticket checker ko passengers se ek ek karke milna hai, coach dar coach.

**Class `Rake` likho jo `Iterable<Integer>` implement kare.** Uska constructor `Rake(int[][] coaches)` hai. `iterator()` ki har call ek naya walker deti hai jo pehle passenger se shuru hota hai aur apne aap chalta hai. `hasNext()` use aage nahi badhata. Koi na bacha ho to `next()` ko `NoSuchElementException` throw karna hai.

Class ke aas paas ka program likha hua hai. Wo ye commands chalata hai:

- `F k`: naya walker `k` tak umar print karta hai. Pehle khatam ho jaaye to program ek baar aur `next()` call karta hai aur `END` print karta hai.
- `T k`: do naye walkers, `a` aur `b`. `k` rounds mein har baar `a` ek passenger leta hai aur phir `b` do. Jiske paas koi nahi bacha wo `-` deta hai.

Ant mein rake par `for`-each loop passengers ki ginti aur umar ka sum print karta hai.
