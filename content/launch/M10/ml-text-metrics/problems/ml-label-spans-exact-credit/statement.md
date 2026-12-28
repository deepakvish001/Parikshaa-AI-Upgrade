A post office tool reads envelopes and marks the parts of the address: house, street, city. Every word gets one tag. `B-X` begins a part of type `X`, `I-X` goes on with it, and `O` belongs to no part. A clerk wrote the **true** tags for the same words. The tool earns a mark only when it finds a part **exactly**.

First turn a row of tags into **spans** `(type, first, last)`, with the places of the first and the last word:

- `B-X` always opens a new span of type `X`.
- `I-X` makes the span longer if the word just before it is in a span of type `X`. Otherwise (first word, after `O`, after another type) it opens a new span of type `X`.

A span of the tool is **right** when the true tags of the **same address** hold a span with the same type, the same first word and the same last word. For a group of spans, let $c$ be the number of right ones, $m$ the number the tool found and $g$ the number of true ones:

$$P = \frac{c}{m}, \quad R = \frac{c}{g}, \quad F = \frac{2c}{m + g}$$

A fraction with 0 below the line is 0. We want, over all addresses of the case:

- the $F$ of **each type** on its own; a type with no true span and no found span is **absent**, and its value is `-1`;
- **micro**: $P$, $R$ and $F$ with the spans of all types in one group;
- **macro**: the plain mean of the $F$ values of the types that are not absent.

If all types are absent, the tool was right to stay silent: the three micro numbers and macro are all 1.

**Write `span_report(true_tags, found_tags, types)`.** The first two are lists of addresses, each a list of tags, and `types` lists the type names. Return a list: the $F$ of each type in the order of `types`, then micro $P$, $R$, $F$, then macro.
