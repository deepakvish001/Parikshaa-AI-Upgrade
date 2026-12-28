A program wants its answer as JSON, but a language model may write anything. So before each choice we hide every token that would break the form.

The form is a table of **states**. State `0` is the start. `table[s, c]` is the state after reading character number `c` of `alphabet` in state `s`, or `-1` if that character is not allowed there. `accept[s]` is `1` if the text may end in state `s`.

A token is a short string. In state `s` a token is **allowed** if all its characters can be read one after the other from `s` without meeting `-1` or a character outside `alphabet`. The **end token** has the number `V`, one after the last word of the vocabulary; it is allowed only when `accept[s]` is `1`.

The model is simulated by two integer matrices. In step $i$ (from 0) token $j$ has the score

$$z_{ij} = \sum_{a} H_{ia} \, E_{ja}$$

where $H$ has one row for each step and $E$ one row for each token, the end token last. The scores do not depend on what was chosen before.

In every step choose the allowed token with the **largest score**; on a tie, the smallest token number. Then move to the state after its characters. Stop after the end token, after the last row of $H$, or as soon as no token at all is allowed.

**Write `write_by_the_rules(alphabet, table, accept, vocab, H, E)`.** `alphabet` is a string, `vocab` a list of `V` strings, the rest are integer arrays. Return the list of chosen token numbers (with the end token, if chosen) and the last state. The end token does not change the state.
