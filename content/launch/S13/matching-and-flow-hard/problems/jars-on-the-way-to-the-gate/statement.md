**For each of `q` plans, find the smallest number of chemists who go without a jar.** There are `n` rooms in a tree. Room `1` is at the gate, and every other room `i` has a corridor towards the gate to room `p[i] < i`.

Room `i` has `s[i]` jars and `d[i]` chemists. Every chemist walks from their room to the gate and takes **one** jar from any room on the way, including their own room and room `1`. They agree who takes which jar, so as few as possible go without.

In plan `t`, **every** room gets `t` more jars than it has now. Plans are independent.

Write `withoutJar(parent, jars, chemists, plans)` (in Python and C: `without_jar`) that returns the answers in the order of the plans.
