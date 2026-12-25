A boy at the boundary writes each ball on a paper slip. Anyone may scribble on a slip. The official score book takes only **valid** slips, and nobody can edit it from outside.

**Write `struct Ball` and `class ScoreBook`.** In a `struct` members are public unless you say otherwise; in a `class` they are private unless you say otherwise.

`Ball` has two `int` members in this order: `runs` and `wide`. The program makes one as `Ball b{runs, wide};` and reads and changes both fields directly.

`ScoreBook(int limit)` is a book for at most `limit` legal balls. It has:

- `bool record(const Ball& b)`: a slip is valid when `runs` is `0` to `6`, `wide` is `0` or `1`, and fewer than `limit` legal balls are in the book. A valid slip adds `runs`; a wide adds `1` more run and is not a legal ball. An invalid slip changes nothing and returns `false`.
- `int runs() const`, `int balls() const`: total runs and legal balls.
- `Ball last() const`: a **copy** of the last accepted slip, or `Ball{0, 0}` if none.

After `record`, the program scribbles on the slip and on the copy from `last()`. The book must not change.
