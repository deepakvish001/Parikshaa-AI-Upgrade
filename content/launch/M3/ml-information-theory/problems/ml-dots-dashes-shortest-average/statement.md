A radio operator can send only two signals, a dot and a dash, and she can leave **no pause** between letters. So every letter needs its own word of dots and dashes, and no word may be the beginning of another word. Then the listener always knows where a letter ends. Every word has at least one signal, even when there is only one letter.

From old messages we know how often each letter comes: letter $i$ was sent $c_i$ times, $N$ letters in all, so its share is $p_i = c_i / N$. If its word has $l_i$ signals, the average is

$$\text{average} = \sum_i p_i \cdot l_i$$

**Write `shortest_words(counts)`.** `counts` is a 1-D integer array. Return four things:

- `lengths`: the word length of every letter, in the order of the input, for a set of words with the **smallest possible average**. If several answers have that average, return any of them.
- `average`: that smallest average.
- `floor`: $\sum_i p_i \cdot \log_2 \frac{1}{p_i}$, a value no set of words can beat.
- `rounded`: the average if letter $i$ simply gets $\log_2 \frac{1}{p_i}$ signals rounded **up** to a whole number, but at least 1.

The program around your function reads the cases and prints the results.
