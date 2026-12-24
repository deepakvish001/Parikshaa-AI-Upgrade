A forest village runs a honey collective. Jars wait in its store, and each jar has a weight in grams. Jars come and go `q` times:

- `add v`: a jar of `v` grams is put in the store.
- `remove v`: one jar of exactly `v` grams leaves the store. Such a jar is there.

The collective pays a bonus on the **heaviest third of the jars**. If there are `m` jars, that means the `t` heaviest ones, where `t` is `m / 3` **rounded up**.

**After every change, give the total weight of the bonus jars.** An empty store gives `0`.

Write the function `topThird(changes)` (in Python and C: `top_third`) that returns one total for each change.
