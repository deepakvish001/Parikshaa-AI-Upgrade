In a very large family, `n` members are numbered `1` to `n`. Member `1` knows a pickle recipe. Member `i` teaches it to member `2i` and member `2i + 1`, if these numbers are at most `n`. So some members teach nobody.

The **branch** of member `k` is `k` together with everyone who got the recipe through `k`.

**Count the members of the branch of `k` who teach nobody.**

Write the function `endMembers(n, k)` (in Python and C: `end_members`) that returns this count.
