A keyboard has a table of next-word probabilities. On new chats we want to know how surprised it is, on average, by each word. The starter holds a program for this, but its numbers cannot be trusted:

- on long chats it says `inf`, though no probability is 0;
- an empty message makes it crash or print nonsense;
- a model that almost never expects a message to end is not punished for it;
- one short odd message changes the result as much as a very long one.

`P` has shape `(V + 1, V + 1)`. Rows `0` to `V - 1` are words and row `V` is the start of a message. Columns `0` to `V - 1` are the next word and column `V` is the end of the message. So the message `4 2` uses three probabilities: `P[V, 4]`, `P[4, 2]` and `P[2, V]`. An empty message uses one, `P[V, V]`.

Let $p_1, \dots, p_M$ be the probabilities used by **all** messages together: $M$ is the number of words plus the number of messages. The surprise per word, in bits, and the perplexity are

$$H = -\frac{1}{M} \sum_{i=1}^{M} \log_2 p_i \qquad \text{and} \qquad 2^{H}$$

If any used $p_i$ is 0, both are infinity.

**Repair `chat_surprise(P, words, lengths)`.** `words` is a 1-D int array with the words of all messages one after another, `lengths` a 1-D int array with the number of words of each message. Return $H$ and $2^H$ as two floats. Use `P` as it is given. You may rewrite the whole body.

The program around your function reads the cases and prints the results.
