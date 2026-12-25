## Problem

**How do you retry temporary errors, stop on a final one, and undo the finished steps?**

```text
Input       Output
2           o1 c1 o2 c2 o2 c2
2 3 o go    DONE takes=3
3 2 o o x   o1 c1 o2 c2 o3 c3 u2 u1
            FAILED step=3 tries=1 reason=broken extra=0
```

In scene one, step 2 needs two takes, so three takes are used. In scene two step 3 breaks at its first take and steps 2 and 1 are undone, latest first.

## Understand The Problem

- `tries` counts the takes of the failing step only.
- A failed step is not undone; only finished ones are.

> **Note:** a `j` take did its work, yet it still fails because closing failed.

## Coming Up With The Solution

### Example 1: a jam after a glitch

One step, limit 2, script `bj`. Take 1 throws `Glitch`; closing throws `Jam`, which Java stores inside the glitch. The catch retries. Take 2 works but closing throws `Jam`. No take is left, so the cause is this `Jam`, with nothing suppressed.

**Why this example?** the cause belongs to the last take, not to the first one.

### Brute force

Open the camera, call the work in a `try`, close it in every branch, and add the closing error with `addSuppressed` yourself. It can be made right, but each forgotten branch leaves a camera open or loses an error.

### Optimal

Loop over the steps, and inside it over the takes. Open each take with try-with-resources. It closes before any `catch` runs, and it attaches a closing error to a work error for you. `catch (Glitch | Jam e)` stores the error and tries again; `catch (Broken e)` stores it and leaves the loop. If the step did not pass, log the undo steps backwards and wrap the stored error in `SceneFailed`.

## Writing The Solution

Read the input, call `shoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * s * limit) and the extra space is O(s).

Common mistake: closing by hand in `finally`: the jam then replaces the glitch, and the report names the wrong reason.

**Let try-with-resources close, keep the last error, and undo in reverse.**
