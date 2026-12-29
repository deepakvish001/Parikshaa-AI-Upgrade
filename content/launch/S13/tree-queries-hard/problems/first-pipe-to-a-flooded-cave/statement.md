After every update on a tree of caves, find the smallest minute at which some pump crew can bring its pipe to some flooded cave.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.
- A crew in cave `v` needs `a` minutes to start its pump. Then it pushes a pipe through the tunnels, one tunnel each minute, in any direction.
- The pipe is long enough for at most `r` tunnels. A flooded cave `d` tunnels away gets the pipe at minute `a + d`, only if `d ≤ r`. A crew can pump in its own cave: `d = 0`.

At the start there are no crews and no flooded caves. Then `q` things happen:

- `1 v a r`: a crew with numbers `a` and `r` comes to cave `v`. No crew is in `v` at this moment.
- `2 v`: the crew in cave `v` goes home.
- `3 v`: cave `v`, which was dry, is flooded.
- `4 v`: cave `v`, which was flooded, is dry again.

**After every line, return that smallest minute**, if all crews now there started to get ready at minute 0. If no crew can reach a flooded cave, the answer is `-1`. This is only a plan: nothing changes. A cave can be flooded and have a crew at the same time.

Write `firstPumping(n, p, ops)` (in Python and C: `first_pumping`) that returns the `q` answers in order.
