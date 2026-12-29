**Count the members of the branch of `k` who teach nobody.**

- `n` members are numbered `1` to `n`. Member `1` knows a recipe.
- Member `i` teaches it to members `2i` and `2i + 1`, if these numbers are at most `n`.
- The **branch** of member `k` is `k` together with everyone who got the recipe through `k`.

Write `endMembers(n, k)` (in Python and C: `end_members`) that returns this count.
