A college has `n` students and `b` buses on one festival morning. Some students change buses on the way, so a student may ride several of them. The list of each student says which buses they rode, and no bus is written twice in one list.

For every **pair** of students, we can count the buses that **both** of them rode. A pair is 2 different students, and it is counted once.

**Find the sum of this count over all pairs of students.**

Write the function `sharedRides(b, rides)` (in Python and C: `shared_rides`) that returns the sum. Here `rides` is the bus numbers of all the lists, one list after another.
