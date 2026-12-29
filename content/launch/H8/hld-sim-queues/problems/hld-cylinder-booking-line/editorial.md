## Problem

**Choose the agents and the longest queue so that few callers are refused, none waits too long, and the price fits.**

```text
Input
2
{"calls": [4, 20, 10, 2, 4], "per_worker": 2, "limit": 2, "max_refused": 10, "worker_price": 50, "line_price": 10, "budget": 380}
{"calls": [4, 20, 10, 2, 4], "per_worker": 2, "limit": 2, "max_refused": 10, "worker_price": 50, "line_price": 10, "budget": 370}

Output
{"workers": 4, "queue_limit": 18}
refused:ok wait:ok cost:ok
null
no design
```

4 agents with 18 lines refuse exactly 4 of the 40 callers. With 3 agents a line long enough for the refusals would wait too long.

## Understand The Problem

- The queue limit counts the callers who will be served in this very minute too, because they come first and are served after.
- A refused caller costs no wait. A short queue protects those who are in it.
- The share of refusals is taken over the whole day, so one bad minute may use up all of it.

> **Note:** The judge does not compare your design with ours. It plays the same day with yours.

## Coming Up With The Solution

### Example 1: what a longer queue changes

Say 30 callers come in one minute and 5 can be served in a minute. With 10 lines 20 are refused and the last one waits 1 minute. With 30 lines nobody is refused, but the last one waits 5 minutes.

**Why this example?** The same agents, two failures of different kinds. The queue only chooses which one you get.

### Brute force

100 numbers of agents times 500 lengths are 50,000 designs for one case, each run over up to 60 minutes.

### Optimal

Fix the agents. A longer queue refuses fewer callers, but it costs more and makes the last caller wait longer. So only one length matters for these agents: the shortest that refuses few enough. Halving finds it in 9 runs. If the wait is too long even then, these agents cannot do it. Do so for each number of agents and keep the cheapest pair.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(workers · minutes · log(queue_limit)) and the extra space is O(1).

Common mistake: Stopping at the first number of agents that holds. The next agent empties the queue sooner, so fewer lines are needed, and with dear lines that saves money.

**A queue moves a burst in time; it cannot replace the agents, and its limit chooses between a refusal and a wait.**
