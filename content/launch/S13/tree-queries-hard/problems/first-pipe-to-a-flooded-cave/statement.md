A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves.

Water breaks into some caves, and pump crews stand ready. A crew in cave `v` needs `a` minutes to start its pump. Then it pushes a pipe through the tunnels, one tunnel in each minute, in the direction it likes. Its pipe is long enough for `r` tunnels and no more. So a flooded cave that is `d` tunnels away gets its pipe at minute `a + d`, but only if `d ≤ r`. A crew can also pump in its own cave: then `d = 0`.

At the start there are no crews and no flooded caves. Then `q` things happen, one after another:

- `1 v a r`: a crew with the numbers `a` and `r` comes to cave `v`. There is no crew in `v` at this moment.
- `2 v`: the crew in cave `v` goes home.
- `3 v`: cave `v`, which was dry, is flooded.
- `4 v`: cave `v`, which was flooded, is dry again.

**After every line, find the smallest minute at which some crew can bring its pipe to some flooded cave**, if all crews that are there now started to get ready at minute 0. If no crew can reach a flooded cave, the answer is `-1`. This is only a plan: no pump really starts, and nothing changes. A cave can be flooded and have a crew at the same time.

Write the function `firstPumping(n, p, ops)` (in Python and C: `first_pumping`) that returns the `q` answers in order.
