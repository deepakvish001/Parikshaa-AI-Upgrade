**Write a class `Server`, so that many servers of a light-bill site together never send a bank more than `limit` payments in a window, although they talk only now and then.**

Windows start at 0, `window`, `2 * window` and so on. The program makes `n` objects `Server(number, n, limit, window)`, numbered 0 to `n - 1`. `now` never goes back and is the same for all.

**Between syncs** a server knows only its settings, what happened at itself, and what it got in its own last syncs. It has a number of **passes**:

- At the start of every window, even if its first call is a `report`, each server has `limit // n` passes, and the servers with a number below `limit % n` have 1 more. Passes left from the last window are lost.
- `allow(now)`: a payment has come here. With a pass, use 1 up and return `True`; without, return `False`.

**A sync** happens inside one second, among the servers that can reach each other (2 or more). The program first calls `report(now)` on each of them; return whatever you want the others to know. Then it calls `learn(now, reports)` on each, with the same list of pairs `(number, report)`, own pair included, smallest number first; there each works out its own new passes. Absent servers hear nothing and keep their passes.

The unused passes of those present, `pool` in all, are shared again by need:

- A server's **need** is 1 plus the payments that came to it, served or refused. This count starts again from 0 at its every sync and at every new window.
- With `total` the sum of the needs of those present, each gets `pool * need // total` passes.
- The passes left over go to those present, 1 each, smallest number first.

**In Java, C++ and JavaScript.**

- Java and C++: `report` returns a `long[]` (`vector<long long>`) with as many numbers as you want. `learn` gets a list of `Report`, each with the `number` of a server and `said`, what that server reported. In Java these are read as `r.number()` and `r.said()`.
- JavaScript: `report` may return anything. `learn` gets an array of pairs `[number, report]`.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
