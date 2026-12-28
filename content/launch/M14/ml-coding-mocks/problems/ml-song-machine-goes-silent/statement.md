**Interviewer:** "This machine plays antakshari: it writes a song word by word. To keep it from saying silly things, only the likeliest words may be chosen. But sometimes it goes silent: my function returns `-1`, no word at all. It happens most when the machine is very sure of one word. Please repair it."

This is what it **should** do. There are `n` words with raw scores $z_0, \ldots, z_{n-1}$. Their chances are

$$q_i = \frac{\exp(z_i)}{\sum_j \exp(z_j)}$$

1. Put the words in order of falling score. With equal scores the smaller index comes first.
2. Take words from the front, and stop as soon as the sum of their chances **reaches** `p`, that is, it is at least $p - 10^{-9}$. The word that makes the sum reach `p` is taken too. So at least one word is always taken.
3. Divide the chances of the taken words by their sum, so that they add up to 1 again.
4. Add up these new chances from the front. The chosen word is the first one at which the running sum is **more than** $u + 10^{-9}$, where `u` is a given number from 0 up to 0.9999.

**Repair `pick_word(scores, p, u)`.** `scores` is a 1-D float array. Return the index of the chosen word (counted from 0) and its **new** chance. The answer is never `-1`. Do not change the inputs. The ready function `chances` is right.

The starter holds the whole broken program. There may be more than one fault.
