A drama troupe has marked `n` spots on the stage, joined by `m` two-way walkways. Every spot can be reached from every other spot.

An actor walks from spot `s` to spot `t`, taking one beat of music for each walkway. The actor **never stands on the same spot twice**. The director wants to know whether the arrival can fall on an even beat, on an odd beat, or both.

**For each of `q` pairs `s`, `t`, look at all walks from `s` to `t` that repeat no spot.** Answer `0` if every such walk uses an even number of walkways, `1` if every one uses an odd number, and `2` if there are walks of both kinds.

Write the function `beatKinds` (in Python and C: `beat_kinds`) that returns one answer for each pair.
