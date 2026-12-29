A model says it is right 97 times out of 100. But almost all transfers are honest. Compare its accuracy with always guessing the most common kind, and with balanced accuracy.

Each transfer has a **kind** (whole number; say 0 honest, 1 stolen card, 2 fake shop).

- **Accuracy:** share of transfers where guess equals truth.
- **Lazy accuracy:** the same for a guard who always says the most common kind in `truth`; on a tie, the **smallest** number.
- **Balanced accuracy:** the plain mean of the hit rates

$$h_k = \frac{\text{transfers of kind } k \text{ that were guessed as } k}{\text{transfers whose truth is } k}$$

over kinds that appear in `truth`. A kind only in `guess` is left out.

**Write `lazy_gap(truth, guess)`.** Both are 1-D whole number arrays of the same length.

**Return four things: accuracy, the lazy guard's kind, lazy accuracy, balanced accuracy.** Do not change the inputs. The surrounding program reads the cases and prints the results.
