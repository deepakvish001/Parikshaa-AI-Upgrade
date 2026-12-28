A model listens to bus stand announcements and scores `c` languages for each sound clip. `n` clips are handled together as one batch. `name_language` turns the scores into chances and then names a language.

For clip $i$ with scores $z_{i0}, z_{i1}, \ldots$ the chance of language $j$ is

$$p_{ij} = \frac{\exp(z_{ij})}{\sum_{l} \exp(z_{il})}$$

where $l$ runs over the `c` languages. The **call** for the clip is the language with the largest chance; if several are equally large, the smallest language number. If this largest chance is **below** `bar`, the call is `-1`: a person must listen.

An operator noticed three things. A clip sent alone gets the chance `1.0` for every language. When another clip joins the batch, the chances of the first clip change, although its scores are the same. And the chances of one clip often do not add up to 1.

The program runs without an error. **Find what is wrong and repair `name_language(scores, bar)`.** `scores` has shape `(n, c)`. Return the chances, shape `(n, c)`, and the calls, an integer array of shape `(n,)`. Scores can be as large as 1000, and the chances must still be right. Do not change the inputs. The reading and printing around the function are correct.
