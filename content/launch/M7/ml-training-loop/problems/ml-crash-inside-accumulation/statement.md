The hostel's computer room gives training jobs only short turns, and a turn may end after any small plate of rows, even in the middle of a step. You write the whole training loop so that it can be cut anywhere.

**Write `work(job, state, plates)`.** It goes on with the job for **at most** `plates` more plates and returns the new state. In the first call `state` is `None`. Between two calls the state is written as text with `json.dumps` and read back, so it may hold only plain numbers, strings, booleans, lists and dictionaries, and nothing else of the last call is left. What else you keep in it is up to you, but the driver reads these keys at the end: `steps`, `epochs`, `best`, `best_w`, `w`.

The job, for the model $\hat{y} = X w$ with the mean squared loss:

1. In every epoch the rows come in order, `plate` rows at a time; the epoch's last plate may be shorter.
2. After every `group` plates, and after the epoch's last plate, comes one **step**. Its slope $g$ is the slope of the mean squared loss over **all rows since the last step**: $g = \frac{2}{r} \sum (x_i^\top w - y_i)\, x_i$ with $r$ rows.
3. If $\|g\| >$ `clip`, then $g$ is scaled down to the length `clip`.
4. Step number $s$ (1, 2, ... over the whole job) uses the rate $\text{rate} \cdot \frac{s}{\text{warm}}$ while $s \le$ `warm`, and $\text{rate} \cdot 0.5^{\lfloor (s - \text{warm}) / \text{half} \rfloor}$ after that. Then $w \leftarrow w - \text{rate}_s \cdot g$.
5. After the last step of an epoch, the validation loss is the mean of $(x^\top w - y)^2$ over the validation rows. If it is **less than** `best - gain`, it becomes `best`, and `best_w` a copy of $w$. Otherwise the epoch was a bad one. The first epoch always becomes the best.
6. The job is finished after `patience` bad epochs in a row, or after `epochs` epochs. A finished job ignores all further calls.

A step and an epoch's check belong to the plate that brought them on: they are done in the same turn. Before the first epoch ends, `best` is `-1` and `best_w` holds the starting weights.

The turns can be thousands, so a call must cost only about as much as the plates it works on. `job` is a dictionary; its keys are listed in the starter.
