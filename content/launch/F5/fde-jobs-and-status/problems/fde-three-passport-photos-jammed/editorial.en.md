## The idea

A job of 240 prints is not one thing that succeeds or fails. It is 240 small things, and each has its own fate. The starter keeps one number for all of them; as soon as something goes wrong it cannot say **which** photo. So give every photo a record of its own: tried how often, out or not, last error. State, numbers and the list of failures are then only read from these records, and "again" is a filter over them.

## Step by step

**1. One `try` for one photo.** The `catch` stands inside the loop. It notes the fault and the loop goes on.

**2. One function for both rounds.** The first round and the retry do the same with other photos:

```js
run(job, job.parts);
run(job, job.parts.filter(canTryAgain));
```

**3. Two kinds of failure.** A jam passes. A damaged file stays damaged: to print it again costs paper and time and gives the agent false hope. Only the machine knows which it is, so its `passing` has to be kept with the photo.

**4. An end to trying.** After three jams of the same photo something else is wrong, and a person should look. Without a limit somebody presses the button all night.

**5. No second round beside the first.** Two people press Retry together. `run` sets `working` before its first `await`, so the second press already sees it and gets `409`.

## Common mistakes

- A new job for the retry: then the agent has two jobs, each with half the truth.
- Emptying `failed` when the retry begins. Until the photo is out, it has still failed.

## What to tell the customer

"From tomorrow a jam costs you one print, not 240. In the list you see what is missing and why. Where it says `File is damaged`, please send that photo again; we cannot mend it here."

## The whole solution

[[code-tabs]]
