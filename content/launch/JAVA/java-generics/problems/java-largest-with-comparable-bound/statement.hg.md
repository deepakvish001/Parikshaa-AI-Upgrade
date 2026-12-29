`static <T extends Comparable<? super T>> T runnerUp(List<T> items)` likho: **runner-up** lautaao, sabse bada item jo sabse bade se strictly chhota ho.

"Chhota" aur "bada" wahi jo `compareTo` kahe. Kai items runner-up ke barabar hon to list mein **pehle** wala do. Sabse bade se chhota koi na ho to `null`.

Diya hua: `Innings implements Comparable<Innings>` zyada runs ko upar, runs barabar hon to kam balls ko upar rakhta hai; `TailInnings extends Innings`. Program `Integer`, `String`, `Innings` aur `TailInnings` ki lists se method call karta hai, to chaaron ke liye compile hona chahiye.
