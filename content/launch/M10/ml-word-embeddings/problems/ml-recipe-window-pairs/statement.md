A program learns the meaning of recipe words from their neighbours. Words like "and" are everywhere and teach little, so many of them are dropped first. Every word is given as a whole number, its id.

**Step 1: thin the text.** The share $f(x)$ of a word $x$ is its count in **all** sentences of the case, divided by the number of words in all those sentences. The chance to keep one copy of it is

$$p(x) = \min\left(1, \sqrt{\frac{a}{f(x)}}\right)$$

Here $a$ is a given number. Every copy has its own draw $u$ from 0 to 1. The copy stays when $u < p(x)$, else it is removed. Shares are counted once, before anything is removed.

**Step 2: make pairs.** Look at each thinned sentence alone. The words that stayed close up, so they are now next to each other. Each word is the centre once. It makes a pair with every other place at most `w` places to its left or right in the same thinned sentence.

**Write `training_pairs(sentences, draws, a, w)`.** `sentences` is a list of 1-D whole number arrays, `draws` a list of float arrays of the same lengths. Return a whole number array of shape `(m, 2)` with rows (centre, neighbour). The order is: sentence by sentence, centres from left to right, and for one centre its neighbours from left to right. Equal pairs are all kept. With no pair, return shape `(0, 2)`.
