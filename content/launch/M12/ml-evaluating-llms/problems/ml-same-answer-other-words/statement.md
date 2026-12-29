Grade a chat reply against the right answers after **cleaning** the text, with a strict mark and a kind (F1) mark. `The cab is at Gate-4!` and `gate 4` say the same thing.

Cleaning a text gives a list of words:

- make every letter small;
- turn every character that is not one of `a` to `z` or `0` to `9` into a **space**;
- split at the spaces;
- drop the words that stand in `fillers`.

One question can have several right answers. After cleaning,

- the **strict mark** is 1 when the reply has the same words **in the same order** as at least one right answer, else 0;
- the **kind mark** looks only at which words are shared, not their order. For one right answer, let $c$ be the number of shared words. A word that comes 2 times in one text and 3 times in the other is shared 2 times. With $a$ words in the reply and $b$ words in the right answer,

$$P = \frac{c}{a} \qquad R = \frac{c}{b} \qquad F = \frac{2 \cdot P \cdot R}{P + R}$$

If both texts have no word left, $F = 1$. If they share no word in any other case, $F = 0$. The kind mark is the **largest** $F$ over all right answers.

**Write `grade(reply, rights, fillers)`.** `reply` is a string, `rights` a list of strings and `fillers` a set of small-letter words. Return the strict mark and the kind mark.

The program around your function reads the questions, prints both marks for each and then the two averages.
