A radio message arrives letter by letter through noise. Before each letter a small model gives a chance to every possible letter. We keep only the chance it gave to the letter that **really came**: 1 means it was sure and right, 0.01 means it was badly surprised.

If the model had guessed evenly among $k$ letters each time, every chance would be $1/k$. So for $n$ letters with chances $r_1, \dots, r_n$ we ask which even guess is equally good: the $k$ for which $n$ chances of $1/k$ have the same product as the real ones.

$$k = \left( \prod_{j=1}^{n} \frac{1}{r_j} \right)^{1/n}$$

A smaller $k$ is a better model. $k$ need not be a whole number.

**Write `guess_sizes(chances, lengths)`.** `chances` is a 1-D float array with the letters of all messages one after another, and `lengths` is a 1-D whole number array: the first `lengths[0]` chances belong to the first message, and so on. Return two things: an array with $k$ for each message, and the $k$ of **all letters taken together as one long message**. A message can have tens of thousands of letters. Do not change the inputs.

The program around your function reads the cases and prints the results.
