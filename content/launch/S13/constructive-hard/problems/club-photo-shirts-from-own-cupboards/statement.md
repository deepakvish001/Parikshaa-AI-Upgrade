**Choose for every member one of their own colours so that no two rivals match.** If there are several ways, print any one of them. If there is no way, print `-1`.

- There are `n` members, and `m` pairs of members are **rivals**.
- Member `i` owns shirts of a few different colours.
- Every member owns **at least as many colours as they have rivals**.
- If any one member is removed, any two of the others are still linked by a chain of rivals inside the rest.

Write the function `pickShirts(n, rivals, shirts)` (in Python and C: `pick_shirts`) that returns the colours, or an empty answer if there is no way.
