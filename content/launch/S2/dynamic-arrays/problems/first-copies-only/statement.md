You get a list of token numbers, one for each slip, in the order the slips were dropped. **Keep each token only once**, at the place of its **first** slip, and throw away every later copy. Which tokens remain, and in what order?

Write the function `firstCopies(v)`. It gets the list of tokens in the order of the slips. It returns a **new list** with the first copy of each token, in the same order.

Print how many different tokens there are, and then the tokens.

- Tokens are between 1 and 1000000. The token 1000000 can appear.
- There is at least 1 slip, so the answer is never empty.
