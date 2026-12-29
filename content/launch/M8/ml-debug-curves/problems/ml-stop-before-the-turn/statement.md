**Find the bug** in a tool that reads two loss logs and says where a training run should have stopped.

`train` and `val` are 1-D arrays with one loss per epoch, counted from 1.

**`when_to_stop(train, val, patience, gain)` should work like this.**

- Epoch 1 is the first **kept** epoch.
- Read the epochs in order. An epoch is **better** when its validation loss is below that of the kept epoch by **more** than `gain`:

$$\text{val}_e < \text{val}_{\text{kept}} - \text{gain}$$

- A better epoch becomes the kept epoch. Any other epoch changes nothing, even if its loss is a little lower.
- The run stops at the first epoch where the last `patience` epochs in a row, this one included, were all not better. If that never happens, it stops at the last epoch.

Return the kept epoch, the stop epoch, and the gap $\text{val}_{\text{kept}} - \text{train}_{\text{kept}}$. Do not change the inputs.

**What people see.** With smooth curves the answer is right. On wobbly logs, runs often go on far past the turn, and the kept epoch is plainly bad: an earlier epoch has a much lower validation loss. Logs that sink slowly go the other way: the tool gives up early.

**Find what is wrong and repair `when_to_stop`.**
