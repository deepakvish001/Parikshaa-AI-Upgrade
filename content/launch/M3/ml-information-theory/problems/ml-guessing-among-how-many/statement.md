Return the perplexity of each message and of all messages together.

For each letter we keep the chance the model gave to the letter that **really came** (1: sure and right; 0.01: badly surprised). The equally good even guess among $k$ letters satisfies

$$k = \left( \prod_{j=1}^{n} \frac{1}{r_j} \right)^{1/n}$$

for chances $r_1, \dots, r_n$. Smaller is better; $k$ need not be whole.

**Write `guess_sizes(chances, lengths)`.** `chances` is a 1-D float array with all messages' letters one after another; `lengths` is a 1-D whole number array: the first `lengths[0]` chances are message one, and so on.

**Return two things:** an array of $k$ per message, and the $k$ of **all letters as one long message**.

A message can have tens of thousands of letters. Do not change the inputs. The surrounding program reads the cases and prints the results.
