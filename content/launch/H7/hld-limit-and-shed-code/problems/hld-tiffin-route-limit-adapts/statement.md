**Write a class `Limiter` that decides how many calls a tiffin app may have open at its route server at one time: more while the answers are quick, fewer when they slow down.**

The program makes one `Limiter(low, high, target, keep)` and calls these methods:

- `start()`: a call wants to go out. A call is **open** from its start until its answer. If the open calls are fewer than `limit`, open this one and return a **token**: any value that counts as true. If not, return `False`.
- `done(token, took)`: the answer to an open call has come. `token` is what `start` returned for it, and `took` is the seconds it took. Answers can come in any order.

`limit` starts at `low`, the count of good answers at 0. In `done`, go in this order:

1. The app was **busy** if `2 * open >= limit`, with this call still counted as open. Then the call is no longer open. This happens for every answer.
2. If the call was started **before the last cut**, in the order of the calls, nothing else happens, however slow it was.
3. If `took` is more than `target`, the answer is **slow**, and this is a **cut**: `limit` becomes `limit * keep // 100`, but not less than `low`. It is a cut even if `limit` was `low` already. The count of good answers becomes 0.
4. Otherwise the answer is quick. If the app was busy, add 1 to the count of good answers; if not, change nothing. When the count reaches `limit`, `limit` grows by 1, but not above `high`, and in any case the count becomes 0.

After a cut more calls may be open than `limit`. They are left alone; new ones are refused until there is room.

**In Java, C++ and JavaScript.**

- Java and C++: `start` returns a `long` (`long long`). `0` refuses the call; any other number opens it and is its token.
- JavaScript: `start` returns `false` to refuse. Anything that counts as true opens the call and is its token.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
