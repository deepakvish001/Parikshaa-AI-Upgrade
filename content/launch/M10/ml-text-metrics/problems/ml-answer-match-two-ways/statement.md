A station helpline bot answers short questions, and people have written down one or more **accepted answers** for each. The bot's answer gets two marks: a strict one and a kind one.

First **clean** every text, in this order:

1. make all letters small;
2. delete every character that is not a letter `a-z`, a digit `0-9` or a space (delete it, do not put a space there);
3. split at spaces into words, and drop the words `a`, `an` and `the`.

Then compare the bot's words with the words of one accepted answer:

- **exact** is 1 when both lists hold the same words in the same order, else 0.
- **F1** ignores the order. Let $c$ be the number of common words: a word that is there $x$ times in one list and $y$ times in the other counts $\min(x, y)$ times. With $m$ words from the bot and $g$ words in the accepted answer,

$$P = \frac{c}{m}, \quad R = \frac{c}{g}, \quad F_1 = \frac{2 P R}{P + R}$$

Here $P$ is the part of the bot's words that is right (precision) and $R$ the part of the accepted words that was found (recall). If $c = 0$, then F1 is 0. But if **both** lists are empty after cleaning, exact and F1 are both 1.

**Write `match_scores(answer, accepted)`.** `answer` is a string and `accepted` a list of strings. Return the largest exact mark and the largest F1 over all accepted answers.
