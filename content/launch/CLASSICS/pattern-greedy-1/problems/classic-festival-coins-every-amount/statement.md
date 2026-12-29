Add as few tokens as possible so that **every whole amount from `1` to `amount`** can be paid exactly. You already have `m` tokens with values `coins`, given from smallest to largest.

To pay one price you may use any of your tokens, but **each token at most once**, and there is no change. Each price is paid on its own, so all tokens are available again for the next price. You may buy new tokens of any whole values.

**Find the smallest number of new tokens you need to buy.**

Write the function `fewestCoins(coins, amount)` (in Python and C: `fewest_coins`) that returns this number.
