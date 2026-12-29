**Write the class `Person`**, whose objects follow each other. A follow goes one way; two people who follow each other are friends.

`Person(name)` has these methods. Those that change something return true, or false when nothing changes.

- `name()`.
- `follow(other)`: false when it is the same person, when `other` is followed already, or when one of the two blocks the other.
- `unfollow(other)`: false when `other` is not followed.
- `block(other)`: ends the follows between the two, **in both directions**. While the block stands, neither can follow the other. False when it is the same person or is blocked already.
- `unblock(other)`: takes back one's own block only. The old follows do not come back. False when this person does not block `other`.
- `following()`: the people this person follows, in the order in which the follows were made.
- `followers()`: the people who follow this person, in the order in which the follows were made.
- `friends()`: the people of `following()` who follow back, in the order of `following()`.
- `suggestions()`: everybody who is followed by at least one friend of this person. Left out are the person, those already followed, and those with a block in either direction. Whoever is followed by more of the friends comes first; with equal numbers the names go in alphabetical order.

The four lists hold `Person` objects. Both people may block each other; then both blocks must go before a new follow.
