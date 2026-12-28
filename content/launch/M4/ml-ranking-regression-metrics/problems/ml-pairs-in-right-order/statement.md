A shop in Ludhiana sells used cycles through an app. A mechanic gave every shown cycle a **grade** (higher is better), and a model gave it a whole-number **score**. The team tests the model with one simple question, asked again and again: *of these two cycles from the same search, which one is better?*

Take two different rows with the **same search number** and **different grades**. This is a **pair**, and its order inside the pair does not matter. The pair is

- **right** if the cycle with the higher grade has the higher score;
- **tied** if both scores are equal;
- **wrong** otherwise.

Rows of different searches, or with equal grades, never make a pair. A tied pair is worth half:

$$\text{share} = \frac{\text{right} + \frac{1}{2} \cdot \text{tied}}{\text{pairs}}$$

**Write `pair_order(search, grades, scores)`.** All three are 1-D integer arrays of length `n`, one value a row. Rows of one search can stand **anywhere** in the arrays, mixed with other searches. Return four values: the number of right pairs, the number of tied pairs, the number of all pairs, and the share. If there is no pair, the share is `-1.0`. Do not change the inputs.

With `n` up to 70000 there can be more than two billion pairs, so looking at each of them is too slow. The program around your function reads the cases and prints the results.
