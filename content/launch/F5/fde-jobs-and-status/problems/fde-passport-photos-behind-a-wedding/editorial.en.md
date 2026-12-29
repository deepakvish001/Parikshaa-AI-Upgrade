## The idea

In the starter each job pushes its photos to the printers. Nobody sees all the jobs, so nobody can keep the limit. Turn it round: a **free printer asks** for the next photo. One function looks at all jobs, and it is the only one that sends anything. In it live both rules, how many at once and whose turn it is.

## Step by step

**1. One place that hands out work.** `fillPrinters` runs when something may have changed: a new job, a print that ended. It fills until no printer is free or nothing is left. It has no `await`, so nothing can change while it decides.

**2. Whose turn?** "The oldest job first" keeps the limit, and the wedding blocks the shop for two hours. "The fewest photos at the printers" lets small orders in: as soon as one print of the wedding ends, the passport photos get that printer. And when the wedding is alone, it uses all three. Nobody has to say which order is big.

**3. Free the printer in every case.** A jam ends a print as well. If only a success gives the printer back, each jam takes one printer out for ever: after three, the lab stands still without any error message. So the count goes down after the `try` and `catch`, for both.

**4. Say no in time.** A queue without a limit only hides the trouble: orders are taken today that will be printed next week. `503` with `Retry-After` is honest, and the shop's program can come again by itself. Only jobs that still need work count, not those of this morning.

## Common mistakes

- A limit inside each job: 3 photos per job, and with two jobs 6 are at the printers.
- `Promise.all` over groups of three: two printers wait for the slowest.

## What to tell the customer

"The printers never get more than they can hold, and nobody waits behind a whole wedding any more. The wedding takes a little longer when others are there. If you buy a fourth printer, change one number."

## The whole solution

[[code-tabs]]
