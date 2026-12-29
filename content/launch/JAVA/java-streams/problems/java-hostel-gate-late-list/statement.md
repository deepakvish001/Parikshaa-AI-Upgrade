Write `static List<String> lateNames(List<Entry> register, int limit)`, with `record Entry(String name, int minutes)`. `minutes` is how long after 9 pm the student came in (negative means before 9 pm). There are `n` entries.

A student is **late** when `minutes` is **more than** `limit`. Return the names of late students **in capital letters**, in register order; a student late twice appears twice. If nobody is late, return an empty list; the program then prints `NONE`.

Try one stream: keep some entries, then change each into a name.
