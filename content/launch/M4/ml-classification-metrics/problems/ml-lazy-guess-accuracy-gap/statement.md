A payment app in Jaipur gives every transfer a **kind**, written as a whole number. For example, 0 is honest, 1 is a stolen card and 2 is a fake shop. A model guesses the kind of each transfer. Its boss is happy: "It is right 97 times out of 100!"

But almost all transfers are honest. A **lazy guard** who never looks, and always says the most common kind, may be right just as often. So we compare three numbers.

- **Accuracy** of the model: the share of transfers where the guess equals the truth.
- **Lazy accuracy:** the same share for the lazy guard. He says one kind every time: the kind that is most common in `truth`. If several kinds are equally common, he says the **smallest** number among them.
- **Balanced accuracy** of the model: work out one hit rate for each kind, then take their plain mean. The hit rate of kind $k$ is

$$h_k = \frac{\text{transfers of kind } k \text{ that were guessed as } k}{\text{transfers whose truth is } k}$$

Only kinds that appear in `truth` count here. A kind that appears only in `guess` has no hit rate and is left out of the mean.

**Write `lazy_gap(truth, guess)`.** Both are 1-D arrays of whole numbers with the same length. Return four things in this order: the accuracy, the kind the lazy guard says, the lazy accuracy, and the balanced accuracy. Do not change the inputs.

The program around your function reads the cases and prints the results.
