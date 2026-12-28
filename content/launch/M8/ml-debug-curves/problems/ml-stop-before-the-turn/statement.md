A lab trains a model that guesses how many people will wait at a bus stop. After every epoch it notes the loss on the training rows and on validation rows that the model never trains on. At some point the first keeps falling while the second turns and climbs. A small tool reads the two logs and says where the run should have ended. A junior engineer wrote it, and you review it.

`train` and `val` are 1-D arrays with one loss per epoch; epochs are counted from 1. This is what `when_to_stop(train, val, patience, gain)` **should** do:

- Epoch 1 is the first **kept** epoch.
- Then read the epochs in order. An epoch is **better** when its validation loss is below the validation loss of the kept epoch by **more** than `gain`:

$$\text{val}_e < \text{val}_{\text{kept}} - \text{gain}$$

- A better epoch becomes the kept epoch. An epoch that is not better changes nothing, even when its loss is a little lower.
- The run stops at the first epoch where the last `patience` epochs in a row, this one included, were all not better. If that never happens, it stops at the last epoch of the log.

Return three things: the kept epoch, the stop epoch, and the gap $\text{val}_{\text{kept}} - \text{train}_{\text{kept}}$ at the kept epoch. Do not change the inputs.

**What people see.** When the validation loss falls smoothly and then climbs smoothly, the answer is right. On real logs, which wobble, runs often go on far past the turn, and the epoch the tool keeps is plainly not a good one: a look at the plot shows an earlier epoch with a much lower validation loss. Logs that sink slowly go wrong the other way: the tool gives up early.

The program runs. **Find what is wrong and repair `when_to_stop`.**
