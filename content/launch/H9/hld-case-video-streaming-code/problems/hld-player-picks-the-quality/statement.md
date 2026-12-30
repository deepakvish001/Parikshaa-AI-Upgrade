**Write a class `Player` that picks the quality of each piece of a lesson, so that the video seldom stops and the quality seldom changes.**

A lesson is cut into pieces of `length` ms of video, fetched one after another. Qualities are numbered from 0, and 0 is the lowest. The program makes one `Player(rates, length, low, high, calm)`; `rates[i]` is the size of one second of video in quality `i`, in kbits. Then it calls two methods in turn. All times are in ms.

- `pick(now, top)`: the player will fetch the next piece now. Return its quality. Only qualities 0 to `top` of this piece are ready.
- `got(now, kbits)`: this piece has now arrived whole; `kbits` is its size.

Two numbers guide the player:

- The **reserve** is the video, in ms, that has arrived and is not yet played. It starts at 0 and grows by `length` when a piece arrives. Video plays whenever the reserve is above 0: in each ms the reserve falls by 1, but never below 0.
- The **speed** looks at the last 3 pieces that arrived, or at all if there are fewer. It is their kbits together × 1000 / their ms together, rounded down. The ms of a piece run from its `pick` to its `got`.

For `pick`, let `last` be the quality returned by the `pick` before. The first rule that fits decides:

1. No piece has arrived yet, or the reserve is below `low`: return 0.
2. Let `goal` be the best quality from 0 to `top` with `rates[goal] * 5 <= speed * 4`, or 0 if there is none. If `goal` equals `last`, return `last`.
3. `goal` is above `last`: count this pick. If it is the `calm`-th counted pick in a row, return `last + 1` and start the count again from 0. Otherwise return `last`.
4. `goal` is below `last`: return `last` if the reserve is at least `high` and `last` is not above `top`. Otherwise return `goal`.

A pick decided by rule 1, 2 or 4 sets the count to 0.

**In Java, C++ and JavaScript.**

- Java and C++: `now` and `kbits` are `long` (`long long`), because a time can pass the range of `int`. `rates` is an `int[]` (`vector<int>`).
- JavaScript: `rates` is an array. To round down, use `Math.floor`.
