A wallet app in Kochi sorts transfers into `K` kinds: honest, stolen card, fake shop, and so on. Frauds are rare, so the training table was filled with extra fraud rows. The model learned that mix, and in real life its fraud chances come out far too high.

You know the share of each kind in the **training** table and its share in **real life**. How likely a certain transfer is to look the way it does, once its kind is known, is the same in both places; only the shares differ. Under this rule the real chances can be worked out exactly from the model's chances.

A teammate wrote the program in the starter. For a model trained on **equal** shares its numbers were right, as in sample 1. For a model trained on other shares they are wrong, as in sample 2, and sometimes `nan` is printed.

**Find the faults and repair `real_life_chances(chance, trained, real)`.** `chance` has shape `(n, K)`: row $i$ holds the model's chances of the kinds for transfer $i$. `trained` and `real` have `K` shares each. Return the corrected chances, shape `(n, K)`, every row adding up to 1. Two rules for zeros:

- A kind whose training share is `0` gets the corrected chance `0`: the model has never seen it.
- If this leaves nothing in a row (every kind of the row comes to 0), the model tells us nothing about that transfer, and its row becomes a copy of `real`.

Do not change the inputs. The program around your function reads the cases and prints the results.
