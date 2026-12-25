Ek cricket club live scoreboard `TreeSet` mein rakhta hai. Better score upar rehta hai: pehle **zyada runs**; runs barabar hon to **kam balls**; dono barabar hon to chhota naam (normal `String` order) upar.

**Record `Score(String name, int runs, int balls)` jo `Comparable<Score>` implement kare, aur class `Board` likho.** Same runs aur balls wale do players **dono** board par rehne chahiye, aur `compareTo` `0` tabhi de jab `equals` `true` ho.

- `void put(Score s)`: ek player ka ek hi score; naya purane ki jagah leta hai.
- `boolean remove(String name)`: player ko hatata hai; board par na ho to `false`.
- `int size()`: players ki ginti.
- `String leader()`: sabse upar wala naam, board khaali ho to `-`.
- `String below(String name)`: is player ke theek neeche wala naam; player aakhri ho ya board par na ho to `-`.
