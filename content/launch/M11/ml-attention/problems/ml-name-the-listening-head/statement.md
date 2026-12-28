A trained model has several attention heads, and each has its own habit in a discussion: one always hears the word just before, one hears itself, one goes back to the first word. The team wants a program that reads the maps and gives each head a name.

`maps` is a float array of shape `(h, n, n)`: `maps[a, i, j]` is how much listener `i` hears word `j` in head `a`. Every row adds up to 1. There is no mask, so a listener may also hear later words.

Listeners 0 and 1 cannot tell the habits apart (for listener 1 the previous word **is** the first word), so all the numbers below use only the listeners $i = 2, \dots, n-1$. For one head $A$, with $c = n - 2$ such listeners:

$$P = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,i-1} \qquad S = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,i} \qquad F = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,0}$$

$$E = \frac{1}{c}\sum_{i=2}^{n-1} \left(-\sum_{j=0}^{n-1} A_{ij} \log_2 A_{ij}\right)$$

$E$ is the mean **entropy** in bits: 0 when a listener hears one word only, $\log_2 n$ when all words are heard equally. A weight of 0 adds 0 to it.

The name is the first line of this list that is true:

1. `previous` if $P \ge 0.5$
2. `itself` if $S \ge 0.5$
3. `first` if $F \ge 0.5$
4. `spread` if $E \ge \log_2(n) - 1$
5. `mixed` otherwise

A value that is smaller than its limit by less than `1e-9` counts as having reached it, so that rounding does not decide.

**Write `name_heads(maps)`.** Return a list of `h` pairs `(name, E)`, one for each head in order. Do not change the input.

The program around your function reads the cases and prints the results.
