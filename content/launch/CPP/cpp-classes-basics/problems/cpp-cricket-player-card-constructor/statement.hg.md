Cricket club har player ka card banata hai. Naya player zero se shuru karta hai. Doosre club se aane wala player apna purana record laata hai.

**Class `PlayerCard` likho**, do constructors ke saath:

- `PlayerCard(string name, int jersey)`: naya player, `0` matches aur `0` runs.
- `PlayerCard(string name, int jersey, int matches, int runs)`: purane record wala player.

Dono constructors do rules maante hain. `1` se `99` ke bahar ka jersey number `0` store hota hai. `0` matches wale player ke `0` runs hote hain, chahe kuch bhi pass kiya ho.

Class mein `void play(int r)` bhi hai, jo ek match aur `r` runs jodta hai, aur `string line() const`, jo `name jersey matches runs` ek ek space ke saath return karta hai.

Class ke aas paas ka program likha hua hai. Wo saare cards banata hai, matches record karta hai aur har card print karta hai.
