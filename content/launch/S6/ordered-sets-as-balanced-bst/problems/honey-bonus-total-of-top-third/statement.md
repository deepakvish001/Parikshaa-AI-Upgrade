Jars are added and removed `q` times. After every change, give the total weight of the heaviest third of the jars.

- `add v`: a jar of `v` grams is put in the store.
- `remove v`: one jar of exactly `v` grams leaves. Such a jar is there.

With `m` jars, the **heaviest third** means the `t` heaviest ones, where `t` is `m / 3` **rounded up**.

**After every change, give the total weight of these jars.** An empty store gives `0`.

Write the function `topThird(changes)` (in Python and C: `top_third`) that returns one total for each change.
