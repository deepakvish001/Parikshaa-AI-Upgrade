## Problem

**Work through the mills, look at the button before everything that begins, and leave no cart open.**

```text
Input
1
{"stop": null, "takes": 2, "mills": [{"name": "Kisan Sugar", "lines": ["sugar 80"], "busy": [7], "sends": []}, {"name": "Shree Dal", "lines": ["toor dal 20", "moong 10"], "busy": [], "sends": ["lost", "ok"]}, {"name": "Godavari Oil", "lines": ["oil 40"], "busy": [5, 5, 5], "sends": []}]}

Output
{"late": [], "report": {"Godavari Oil": "busy", "Kisan Sugar": "confirmed", "Shree Dal": "confirmed"}, "slept_on": 0, "yard": {"Godavari Oil": "free", "Kisan Sugar": "confirmed", "Shree Dal": "confirmed"}}
```

Without a stop all three limits show: the wait of 7 seconds in two pieces, a second confirm after a lost one, and the third busy answer that ends a mill.

## Understand The Problem

- The button is looked at before each write and before each piece of sleep.
- A write that is running has an answer, and that answer is the truth.
- Every mill is in the report, also those that were never reached.

> **Note:** In a real program the stop signal lives outside the agent, in a table or a file, so that it works even when the model does not listen.

## Coming Up With The Solution

### Example 1: a cook who is called away: no new pan, but the gas under the old one goes off

Each action takes 2, stop at 3. Open from 0 to 2. The line begins at 2 and ends at 4. Now the button is pressed: no confirm. The cart is open, so release it. The next mill: not started.

**Why this example?** The stop falls inside an action, and there are exactly two things left to do, a release and a report.

### Brute force

Play each mill as a machine with three states and one clock. It gives the same result, but it reads the case, which a real agent cannot do.

### Optimal

Three helpers. `wait` sleeps in pieces while the button is not pressed. `open_cart` knocks at most three times. `one_mill` adds and confirms with a look at the button before each call, believes a confirmed answer, and otherwise releases.

## Writing The Solution

Read the input, call `run_orders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(all actions) per case and the extra space is O(1).

Common mistake: Reading a timeout as a no. After the stop such an order is then cancelled by the release, or sent again before it.

**Stopping is not walking away: it is ending in a state that you can name.**
