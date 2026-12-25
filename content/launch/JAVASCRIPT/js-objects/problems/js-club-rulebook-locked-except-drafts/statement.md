A cricket club keeps its rulebook as one nested object. The season has started, so nobody may change it. The secretary already holds a reference to **every part** of the book and will try to write through those references.

**Write the function `lockRules(rules)`.** It must freeze, in place, the object `rules` and every object and array inside it, at any depth. There is one exception: a value stored under a key named `draft`, and everything inside that value, is left as it is, because the coach is still writing it. The object that holds the key `draft` is still frozen.

Some parts may already be frozen with a plain `Object.freeze` before your function is called. What is inside them may still be open.

The program around the function is written for you. It reads the book, calls `lockRules(rules)`, tries the writes and prints the book.
