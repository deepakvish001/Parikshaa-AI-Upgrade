Add the same float32 coins in three ways and return the three totals.

float32 keeps only about 7 digits, so when a total is large, part of a small coin is lost. Every single addition and subtraction below is done in float32: its result is **rounded** to the nearest float32.

1. **Plain:** start with 0 and add the coins one after another, first to last.
2. **With a small box:** keep a total $s$ and a box $c$, both 0 at the start. The box holds how much $s$ is too large just now (negative: too small). For each coin $x$, in order:

$$y = x - c$$

$$t = s + y$$

$$c = (t - s) - y$$

Then $t$ becomes the new $s$. The last $s$ is the answer.

3. **By halves:** the total of one coin is the coin. For $n$ coins with $n > 1$, the first half has $n / 2$ coins, rounded **down**, and the second half has the rest. Total each half by this same rule, then add the two totals.

**Write `three_totals(coins)`.** `coins` is a 1-D float32 array.

**Return the three totals in this order: plain, with a small box, by halves.** Do not change the input.

The surrounding program reads the cases and prints the results.
