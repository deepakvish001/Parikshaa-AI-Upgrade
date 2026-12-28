A relay coach lets the team practise as long as its best time still improves. After a few days in a row without real progress the practice ends, and the team goes back to the plan of its best day. A training loop can do the same with the loss on the **validation rows**, which the model does not learn from.

**Write `train_until_tired(weights, one_epoch, epochs, patience, least)`.**

- `weights` is a 1-D float array. Calling `one_epoch()` trains one epoch: it **changes `weights` in place** and returns the validation loss after that epoch.
- Run at most `epochs` epochs, counted from 1. The best loss starts at infinity.
- An epoch is **better** if its loss is strictly less than the best loss minus `least`. Then its loss is the new best loss. The best loss changes only in this case.
- Every other epoch is a tired one. After `patience` tired epochs **in a row** stop at once: do not call `one_epoch` again.
- A loss can be `nan`, not a number. Such an epoch is a tired one, never a better one.

At the end `weights` itself, the same array, must hold the values it had right after the best epoch, whatever ended the training. If no epoch was better, it must hold the values from before the first epoch.

Return `(best_epoch, best_loss)`, or `(0, np.inf)` if no epoch was better.
