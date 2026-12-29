A model that sorts transfers into `K` kinds was trained on a table filled with extra fraud rows, so its chances are wrong in real life. Correct them.

You know each kind's share in the **training** table and in **real life**. How likely a transfer is to look the way it does, once its kind is known, is the same in both places; only the shares differ. Under this rule the real chances can be worked out exactly from the model's chances.

For a model trained on **equal** shares the starter program is right, as in sample 1. For other shares it is wrong, as in sample 2, and sometimes `nan` is printed.

**Find the faults and repair `real_life_chances(chance, trained, real)`.** `chance` has shape `(n, K)`: row $i$ holds the model's chances of the kinds for transfer $i$. `trained` and `real` have `K` shares each. **Return the corrected chances**, shape `(n, K)`, every row adding up to 1.

Two rules for zeros:

- A kind whose training share is `0` gets the corrected chance `0`: the model has never seen it.
- If this leaves nothing in a row (every kind of the row comes to 0), that row becomes a copy of `real`.

Do not change the inputs.
