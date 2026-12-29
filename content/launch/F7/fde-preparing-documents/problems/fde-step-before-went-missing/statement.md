Cut the repair jobs of a manual into parts of `size` steps that overlap.

A chat for mechanics answers from one part of a pump manual. The part it found began with "Open the cover". The step before, "Close the valve on the pressure side", was in another part, and the mechanic got wet to the knees.

**Write `cut_jobs(jobs, size, overlap)`.** Each job is a dict with `job`, its name, and `steps`, a list of texts.

1. A part has steps of **one job only**.
2. The first part of a job begins at step 1. Every part has `size` steps; only the last part of a job may have fewer.
3. Every later part of a job begins with the last `overlap` steps of the part before it.
4. A job is done as soon as a part holds its last step. So no part has only steps that the part before it already has.

**Return the list of all parts, in the order of the manual.** A part is a dict:

- `job`: the name of its job;
- `from`: the number of its first step in that job, counted from 1;
- `steps`: its steps, in order.
