## Problem

**Give each due run to one worker at a time, and take a result only from the claim that still holds the run.**

```text
Input                  Output
14                     w1 rates 1
10 5 2                 w2 none
job rates 0 60 -       w1 done
job bills 0 60 rates   w2 bills 2
claim 0 w1             w2 retry
claim 1 w2             w1 none
ok 4 w1                w1 bills 3
claim 5 w2             w1 done
bad 6 w2               w2 none
claim 10 w1            w2 rates 4
claim 11 w1            w1 none
ok 12 w1
claim 59 w2
claim 60 w2
claim 60 w1
```

`rates` is claimed first and `bills` has to wait for it. `bills` fails at 6 and may start again at 11. At 60 only `rates` is ready, because `bills` needs run 2 of `rates`.

## Understand The Problem

- A lease is a lock with an end. A dead worker needs no one to clean up after it.
- The claim number tells a new claim from an old one, even for the same job and the same worker.
- Every claim costs a try when it is given, so a job that kills its workers also comes to an end.

> **Note:** No timer runs. The end of a lease is seen only when the next call compares it with `now`.

## Coming Up With The Solution

### Example 1: a worker that froze

Let `lease` be 10 and `tries` 3. `w1` gets `stock` with number 1 at 0 and freezes. At 10 `w2` gets it with number 2. At 12 `w1` wakes and says ok: number 1 is old, so the answer is late. At 15 `w2` says ok, and the run is done once.

**Why this example?** Without the number, `w1` would close a run that `w2` is still working on, and the answer of `w2` would hit the next one.

### Brute force

Keep only the list of claims and count runs, tries and live claims from it at each question. With 2000 lines this is slow, but it is a good check.

### Optimal

One record for each job is enough. A claim sets the live number, adds a try and moves the time from which the job may be claimed to the end of the lease. A failure moves that time to the end of the pause. A done run clears the tries and adds `every` to the due time. `finish` begins with one test: is this number live, and is there time left?

## Writing The Solution

Make one `Scheduler`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(J) per claim, O(1) per answer, for J jobs and the extra space is O(J + q).

Common mistake: Setting the next run from the end of the last. Each run then drifts by its own length, and the job of 06:00 comes at 06:20 after some weeks.

**Let time free the job, and let the number decide who may still speak for it.**
