## Problem

**Find a timeout, a number of tries and enough workers so that renewals succeed in both hours without flooding the office.**

```text
Input
2
{"renewals": 20, "answers": {"calm": [[1, 90], [3, 8]], "slow": [[2, 60], [6, 20]]}, "success": {"calm": 99, "slow": 90}, "wait_s": 12, "office_rps": 32, "worker_price": 10, "budget": 800}
{"renewals": 20, "answers": {"calm": [[1, 90], [3, 8]], "slow": [[2, 60], [6, 20]]}, "success": {"calm": 99, "slow": 90}, "wait_s": 12, "office_rps": 30, "worker_price": 10, "budget": 800}

Output
{"timeout_s": 2, "tries": 3, "workers": 78}
success:ok wait:ok office:ok workers:ok cost:ok
null
no design
```

With 2 seconds and 3 tries, 93.6% succeed in the slow hour. The office gets 31.2 calls a second, and 62.4 workers are busy, so 78 are needed.

## Understand The Problem

- A try that times out is not free: the office was called and the worker waited.
- The slow hour usually decides, but the calm hour can have the higher goal.
- Tries raise the success and the load together.

> **Note:** A timeout can also be too short: the office works on answers that nobody waits for.

## Coming Up With The Solution

### Example 1: the same office, two timeouts

Say 50% of the calls are answered after 2 seconds and 50% after 5. With a timeout of 2 and 3 tries, 87.5% succeed with 1.75 calls each. With a timeout of 5, a single call always succeeds.

**Why this example?** The longer wait is right here, because the answers are late but do come. If they never came, waiting would only hold workers.

### Brute force

All 60 timeouts with 6 numbers of tries, using all workers the budget buys. It works, but gives no idea of the price.

### Optimal

Only the seconds in the lists matter as timeouts. Between two of them no further answer arrives, while each failing call holds its worker longer. That leaves at most 12 timeouts with 6 numbers of tries. For each pair take the busier hour, divide by 80% and round up to get the workers. Of the pairs that hold the other needs, keep the one with the fewest workers and compare its price with the budget.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows · tries) per case and the extra space is O(1).

Common mistake: Looking at the calm hour. There one retry is rare, but in the slow hour every second call may need one, and the office gets far more calls than people.

**A timeout decides how long you wait for nothing, the tries decide how hard you push somebody who is already slow.**
