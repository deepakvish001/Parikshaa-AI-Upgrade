A chess club in Kochi takes a yearly photo. The club has `n` members, and `m` pairs of members are **rivals**: they have played a match against each other. In the photo two rivals must not wear shirts of the same colour.

Everybody brings a shirt from home. Member `i` owns shirts of a few different colours. The secretary knows two facts:

- every member owns **at least as many colours as they have rivals**;
- the club holds together well: if any one member stays at home, any two of the others are still linked by a chain of rivals inside the rest.

**Choose for every member one of their own colours so that no two rivals match.** If there are several ways, print any one of them. If there is no way, print `-1`.

Write the function `pickShirts(n, rivals, shirts)` (in Python and C: `pick_shirts`) that returns the colours, or an empty answer if there is no way.
