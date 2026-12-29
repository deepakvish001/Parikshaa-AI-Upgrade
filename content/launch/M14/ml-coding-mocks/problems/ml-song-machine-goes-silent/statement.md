Repair `pick_word(scores, p, u)`, which picks a word from the likeliest ones. Sometimes it returns `-1`, no word at all, mostly when the model is very sure of one word. There may be more than one fault; `chances` is right.

**What it should do.** `scores` $z_0, \ldots, z_{n-1}$ give

$$q_i = \frac{\exp(z_i)}{\sum_j \exp(z_j)}$$

1. Order words by falling score; ties: smaller index first.
2. Take words from the front until the sum of their chances **reaches** `p` (at least $p - 10^{-9}$). The word that reaches it is taken too, so at least one word is taken.
3. Divide the taken chances by their sum.
4. Add these new chances from the front. The answer is the first word at which the running sum is **more than** $u + 10^{-9}$, where `u` is from 0 up to 0.9999.

**Return the index of the chosen word (from 0) and its new chance.** The answer is never `-1`. Do not change the inputs.
