**Find the bug** in a function that turns class scores into chances and names a class.

`n` clips are handled as one batch, with `c` languages. For clip $i$ with scores $z_{i0}, z_{i1}, \ldots$ the chance of language $j$ is

$$p_{ij} = \frac{\exp(z_{ij})}{\sum_{l} \exp(z_{il})}$$

with $l$ over the `c` languages. The **call** is the language with the largest chance; on a tie, the smallest number. If this largest chance is **below** `bar`, the call is `-1`.

A clip sent alone gets the chance `1.0` for every language. When another clip joins the batch, the first clip's chances change although its scores are the same. And one clip's chances often do not add up to 1.

**Find what is wrong and repair `name_language(scores, bar)`.** `scores` has shape `(n, c)`. Return the chances, shape `(n, c)`, and the calls, an integer array of shape `(n,)`. Scores can be as large as 1000, and the chances must still be right. Do not change the inputs. The reading and printing around the function are correct.
