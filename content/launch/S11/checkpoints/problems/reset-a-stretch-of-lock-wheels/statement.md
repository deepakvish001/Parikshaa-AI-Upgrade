The strong room of a prison has a row of `n` lock wheels. Wheel `i` shows a number `a_i` from `0` to `k − 1`.

One **turn** picks any block of neighbouring wheels and moves all of them one notch, either forward (`x → x + 1`) or backward (`x → x − 1`), modulo `k`. So after `k − 1` comes `0`.

You get `q` independent questions `l r`: only wheels `l` to `r` must show `0`, and a turn may use only wheels inside `l..r`. **For each question find the fewest turns.** The wheels do not change between questions.

Write the function `fewestTurns(k, a, queries)` (in Python and C: `fewest_turns`) that returns one answer per question.
