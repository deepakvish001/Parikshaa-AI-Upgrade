Write a full training loop that can be paused after any small batch (a **plate** of rows) and resumed, even in the middle of a step.

**Write `work(job, state, plates)`.** It goes on with the job for **at most** `plates` more plates and returns the new state. In the first call `state` is `None`. Between calls the state is saved with `json.dumps` and read back, so it may hold only plain numbers, strings, booleans, lists and dictionaries, and nothing else of the last call is left. The driver reads these keys at the end: `steps`, `epochs`, `best`, `best_w`, `w`.

The model is $\hat{y} = X w$ with mean squared loss:

1. In every epoch rows come in order, `plate` rows at a time; the last plate may be shorter.
2. After every `group` plates, and after the epoch's last plate, comes one **step**. Its slope $g$ is over **all rows since the last step**: $g = \frac{2}{r} \sum (x_i^\top w - y_i)\, x_i$ with $r$ rows.
3. If $\|g\| >$ `clip`, scale $g$ down to length `clip`.
4. Step number $s$ (1, 2, ... over the whole job) uses rate $\text{rate} \cdot \frac{s}{\text{warm}}$ while $s \le$ `warm`, then $\text{rate} \cdot 0.5^{\lfloor (s - \text{warm}) / \text{half} \rfloor}$. Then $w \leftarrow w - \text{rate}_s \cdot g$.
5. After an epoch's last step, the validation loss is the mean of $(x^\top w - y)^2$. If it is **less than** `best - gain`, it becomes `best` and `best_w` a copy of $w$; otherwise the epoch is bad. The first epoch always becomes the best.
6. The job ends after `patience` bad epochs in a row, or after `epochs` epochs. A finished job ignores further calls.

A step and an epoch's check are done in the same call as the plate that caused them. Before the first epoch ends, `best` is `-1` and `best_w` holds the starting weights.

There can be thousands of calls, so a call must cost only about as much as its plates. The starter lists the keys of `job`.
