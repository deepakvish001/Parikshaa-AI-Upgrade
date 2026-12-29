A pump maker has put its service manuals behind a chat for mechanics in the field. The chat finds one part of a manual and answers from it. Yesterday a mechanic asked how to open the pump cover. The part it found began with "Open the cover". The step before it, "Close the valve on the pressure side", was at the end of the part before. He got wet to the knees.

So parts must overlap. A manual is a list of repair jobs, and a job is a list of steps.

**Write `cut_jobs(jobs, size, overlap)`.** Each job is a dict with `job`, its name, and `steps`, a list of texts. Return the list of all parts, in the order of the manual. A part is a dict:

- `job`: the name of its job;
- `from`: the number of its first step in that job, counted from 1;
- `steps`: its steps, in order.

The rules:

1. A part has steps of **one job only**.
2. The first part of a job begins at step 1. Every part has `size` steps, only the last part of a job may have fewer.
3. Every later part of a job begins with the last `overlap` steps of the part before it.
4. As soon as a part holds the last step of its job, that job is done. So no part consists only of steps that the part before it already has.
