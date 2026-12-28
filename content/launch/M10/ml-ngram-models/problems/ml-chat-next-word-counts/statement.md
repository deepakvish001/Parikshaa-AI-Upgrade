A phone keyboard wants to guess the next word of a Hinglish chat. First it must count, in old messages, which word came right after which.

Every word is an id from `0` to `V - 1`. Two marks are added to **every** message: the start mark `<s>` (id `V`) before it and the end mark `</s>` (id `V + 1`) after it. So the message `4 2` is read as `<s> 4 2 </s>` and gives three pairs: `(<s>, 4)`, `(4, 2)`, `(2, </s>)`. An empty message still gives one pair, `(<s>, </s>)`. No pair joins two messages.

Let $C_{ab}$ be the number of pairs in which $b$ comes right after $a$. The share of $b$ after $a$ is

$$P_{ab} = \frac{C_{ab}}{\sum_{j} C_{aj}}$$

where $j$ runs over all `V + 2` ids. If nothing ever came after $a$, its whole row of shares is `0`.

**Write `next_word_table(words, lengths, V)`.** `words` is a 1-D int array with the words of all messages one after another, and `lengths` is a 1-D int array with the number of words of each message. Return two arrays of shape `(V + 2, V + 2)`: the counts $C$ and the shares $P$. The row is the earlier id, the column the later one.

The program around your function reads the cases and prints the cells that are asked for.
