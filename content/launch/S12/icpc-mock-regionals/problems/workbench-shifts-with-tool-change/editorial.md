## Problem

**Split the tasks among the fewest workers, respecting the rules and the time lost on tool changes.**

```text
Input      Output
3 0 10 3   2
4 4 3
1 2 1
```

Tasks 1 and 3 share a tool, so one worker does both without a change. Task 2 goes to the other worker. All three need at least 11 seconds, which is more than 10.

## Understand The Problem

- A rule only fixes what comes earlier in the line.
- The change time depends on the order inside one worker.
- A new worker starts free of any change.

> **Note:** Reading the workers one after another gives one order of all tasks that obeys the rules.

## Coming Up With The Solution

### Example 1: the same set, two different endings

With `C = 10` and `s = 4`, take tasks of 3 and 3 seconds with tools A and B. Done alone by one worker they cost 3 + 4 + 3 = 10. The set of done tasks is the same whichever came last, but a next task of tool B fits differently after A than after B. So the last tool must be remembered.

**Why this example?** It shows why the set of tasks alone is not enough.

### Brute force

Try every order and fill workers greedily. That is correct, but 16 tasks have about 2·10^13 orders.

### Optimal

Build the order one task at a time. What matters later is which tasks are done, the tool last used, the number of workers, and the time the last worker has used. For the same set and tool, a pair with fewer workers is never worse, and with equal workers a smaller time is never worse. So keep one pair for each of `2^16 · 4` states. From a state add every task whose required tasks are all done. It joins the last worker if the time with a possible change fits in `C`, else a new worker takes it.

## Writing The Solution

Read the input, call `fewestWorkers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:workbench-shifts-with-tool-cha-run]]

The time complexity is O(2^n · n · K), K = 4 tools and the extra space is O(2^n · K).

Common mistake: keeping one value per set and dropping the tool, or charging a change to a fresh worker.

**When order matters only through the last item, add it to the state.**
