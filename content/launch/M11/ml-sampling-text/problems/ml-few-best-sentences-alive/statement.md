In a word game the computer builds a sentence word by word. The words are the numbers 0 to `V - 1`. Word `0` is the **end word**: it finishes a sentence.

`table` has shape `(V, V)`. `table[a, b]` is the log-chance of word `b` right after word `a`. Nothing follows the end word, so row `0` is used for something else: it holds the log-chances of the **first** word. The total of a sentence is the sum of the log-chances of its words, the end word included.

Trying every sentence is hopeless, so only a few stay alive. At the start one empty sentence is alive. A step works like this.

1. Every live sentence is extended by every word, the end word too. All these are the candidates.
2. The `width` candidates with the highest totals stay (all of them if there are fewer). They are ranked by falling total. With equal totals, the one that comes from the live sentence with the better rank goes first; from the same live sentence, the smaller word goes first.
3. A staying candidate that ends in word `0` is **finished**. It used up one of the `width` places in this step and is not extended again. The others are the live sentences of the next step, in the same order.

There are at most `longest` steps. After the last one, the sentences still alive count as finished just as they are. If no sentence is alive earlier, the steps stop.

A finished sentence of $L$ words, the end word included if it is there, gets the score

$$\text{score} = \frac{\text{total}}{L^{\alpha}}$$

**Write `best_sentence(table, width, longest, alpha)`.** Return the list of words of the finished sentence with the highest score, and that score. Scores that differ by less than `0.000000001` are equal: then the sentence with fewer words wins, and with the same number of words the one with the better rank in its last step. Do not change `table`.

The program around your function reads the cases and prints the results.
