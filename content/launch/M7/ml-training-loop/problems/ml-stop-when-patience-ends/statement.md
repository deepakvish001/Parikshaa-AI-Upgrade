Train with early stopping on the validation loss, and put back the best weights at the end.

**Write `train_until_tired(weights, one_epoch, epochs, patience, least)`.**

- `weights` is a 1-D float array. Calling `one_epoch()` trains one epoch: it **changes `weights` in place** and returns the validation loss after it.
- Run at most `epochs` epochs, counted from 1. The best loss starts at infinity.
- An epoch is **better** if its loss is strictly less than the best loss minus `least`. Then its loss becomes the best loss. The best loss changes only then.
- Every other epoch is a tired one. After `patience` tired epochs **in a row** stop at once: do not call `one_epoch` again.
- A loss can be `nan`. Such an epoch is tired, never better.

At the end `weights` itself, the same array, must hold the values it had right after the best epoch, however training ended. If no epoch was better, it must hold the values from before the first epoch.

**Return** `(best_epoch, best_loss)`, or `(0, np.inf)` if no epoch was better.
