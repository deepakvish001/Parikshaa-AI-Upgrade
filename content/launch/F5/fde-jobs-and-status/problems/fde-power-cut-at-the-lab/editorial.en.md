## The idea

Two things have to outlive the power cut: **what is to be done** and **how far we are**. Both go to the disk as they happen. But "print" and "note it" are two steps in two places, and the power can go between them. Then our note says 4 and the tray holds 5. No order of the two steps helps: if we note first, a print is missing; if we print first, one comes twice.

The way out is to ask the one who knows. Give each print a name **before** it is made; after the restart ask the machine whether a print of that name has come out.

## Step by step

**1. Save before you promise.** `202` means "you can go home". So the job is on the disk before the answer goes out.

**2. A name that is the same after the restart.** The job's id and the place in the order:

```js
const ref = `job ${job.id}, print ${job.printed + 1}`;
```

A random name or a counter in memory would be another one next time, and the machine would say "never seen". The photo's name is no good either: two copies of one photo would share it, and the second is never printed.

**3. Ask, then print.**

```js
if (!cameOut(ref)) await print(ref, photo);
```

This asks before each print and not only after a restart. It costs little, and there is no special road for the bad night that nobody has ever tried.

**4. Start working at the start.** `work()` runs once when the server starts. Otherwise the old jobs lie on the disk and wait until somebody orders something.

**5. Take `working` as well as `waiting`.** The state on the disk is that of the moment when the power went. "Working" there means only "somebody was at it".

## Common mistakes

- Setting `printed` back to 0 and starting the job again: 140 prints twice, as the technician did.
- Marking every interrupted job as `failed`. Honest, but somebody has to be there at night to press Retry.

## What to tell the customer

"After a power cut the lab goes on by itself, at the print where it stopped. You need not send anything again, and please do not: that is how the double prints came about."

## The whole solution

[[code-tabs]]
