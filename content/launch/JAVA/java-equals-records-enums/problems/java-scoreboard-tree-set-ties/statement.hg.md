Record `Score(String name, int runs, int balls)` (`Comparable<Score>` implement kare) aur class `Board` likho, `TreeSet` mein live scoreboard.

Behtar score upar: **zyada runs** pehle; runs barabar hon to **kam balls** pehle; dono barabar hon to chhota naam (normal `String` order) pehle. Same runs aur balls wale do players **dono** rahein, aur `compareTo` `0` theek tabhi de jab `equals` `true` ho.

- `void put(Score s)`: har player ka ek score; naya purane ko badalta hai.
- `boolean remove(String name)`: player hatao; board par na ho to `false`.
- `int size()`: players ki ginti.
- `String leader()`: sabse upar wala naam, khaali ho to `-`.
- `String below(String name)`: is player ke theek neeche wala naam, ya aakhri ho ya board par na ho to `-`.
