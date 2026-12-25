A cricket club makes a card for every player. A new player starts with nothing. A player who joins from another club brings an old record.

**Write the class `PlayerCard`** with two constructors:

- `PlayerCard(string name, int jersey)`: a new player with `0` matches and `0` runs.
- `PlayerCard(string name, int jersey, int matches, int runs)`: a player with an old record.

Both constructors keep two rules. A jersey number outside `1` to `99` is stored as `0`. A player with `0` matches has `0` runs, whatever was passed.

The class also has `void play(int r)`, which adds one match and `r` runs, and `string line() const`, which returns `name jersey matches runs` with one space between them.

The program around the class is written for you. It makes all the cards, records the matches and prints every card.
