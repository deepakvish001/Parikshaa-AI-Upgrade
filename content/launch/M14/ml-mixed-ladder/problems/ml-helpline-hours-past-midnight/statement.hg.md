Circular clock par logon ke duty start times ko purane plan se naye mein sabse kam kharch par badlo.

**`least_shift_cost(times, old, new, day, later, earlier)` likho.** Clock `0` se `day - 1` tak, phir 0. `times`, `old`, `new` length `n` ke 1-D integer arrays; times saare alag, **kisi bhi order** mein: abhi `old[i]` log `times[i]` par shuru karte hain, `new[i]` karne chahiye. Kul log barabar, aur kaun kahan shuru kare isse farak nahi.

**Baad** mein shuru karne ka `later` rupees per minute, **pehle** ka `earlier` per minute. Clock ring hai: minute `day - 10` se minute 5 tak 15 minute baad hai. Har aadmi ko sasti disha mein hilaya ja sakta hai.

**Do whole numbers return karo:**

1. purane plan ko naye mein badalne ka sabse kam total payment;
2. sabse kam total agar kisi ko midnight paar na karwaya jaaye (`day - 1` aur `0` ke beech ka step, kisi bhi taraf).

Inputs ko mat badalna.
