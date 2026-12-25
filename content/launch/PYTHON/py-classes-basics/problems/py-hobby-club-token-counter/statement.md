A school runs hobby clubs. Every club keeps its own list of members. All clubs take their entry tokens from **one roll**, so the token numbers go `1, 2, 3, ...` across the whole school.

**Write the class `HobbyClub`.**

- The class has an attribute `issued`, the number of tokens given out so far, `0` at the start. It is read as `HobbyClub.issued`.
- `HobbyClub(name)` stores `name` and gives the club an empty list `members`.
- `club.join(student)` adds the student at the end of this club's `members` and returns the next token number. If the student is in this club already, it changes nothing and returns `0`.

The program around the class opens clubs at any time, also after tokens have been given out, and reads `name`, `members` and `HobbyClub.issued`.
