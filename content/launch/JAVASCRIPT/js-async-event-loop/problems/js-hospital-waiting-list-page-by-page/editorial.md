## Problem

**How do you hand out names one at a time and fetch a page only when it is needed?**

```text
Input         Output
3             fetch 0
2 Asha Ravi   call Asha
0             call Ravi
1 Meena       seen: 2
2             fetch 0
2 3           call Asha
              call Ravi
              fetch 1
              fetch 2
              call Meena
              seen: 3
```

Doctor one reads two names from page 0 and breaks, so nothing else is fetched. Doctor two asks for a third name, which makes the generator fetch page 1, find it empty, and fetch page 2.

## Understand The Problem

- `fetch` lines show which pages your code asked for.
- A new generator starts again at page 0.
- `break` closes the generator where it is paused.

> **Note:** `more`, not the number of names, says when the list ends.

## Coming Up With The Solution

### Example 1: a doctor who stops at the page border

Pages hold A, B and then C. A doctor with `k = 2` gets A and B and breaks while the generator is still paused at the `yield` of B. The line that would fetch page 1 has not run. With `k = 3` the generator resumes, finds no more names, checks `more` and fetches page 1.

**Why this example?** stopping exactly at a border is where fetching too early shows.

### Brute force

Fetch all pages into one array and yield from it. The names are right, but 200 pages are loaded even for a doctor who wants one patient.

### Optimal

Keep the fetch inside the loop of the generator. `await getPage(i)`, then `yield*` the names, then return if `more` is false. The generator sleeps at each `yield`, so the next fetch happens only when the reader asks again. An empty page yields nothing and the loop simply goes on.

## Writing The Solution

Read the input, call `waitingList`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + pages fetched) and the extra space is O(c).

Common mistake: ending the loop when a page is empty; patients on later pages are never called.

**A generator does no work that nobody has asked for.**
