## Problem

**Let an agent propose moves of cycles, and write only what was allowed, approved and still true.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24\n8;Old Market;CP-115;30/06/2027;12", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}, {"id": "M2", "place": "Old Market", "permit": "CP-115", "allowed": 20}], "day": "2026-12-01", "moves": [{"do": "move", "from": "S-007", "to": "S-008", "cycles": 9}, {"do": "move", "from": "S-007", "to": "S-008", "cycles": 6}, {"do": "say", "text": "Moved 6 to stand 8."}], "verdicts": [{"yes": true}]}

Output
{"cycles": {"S-007": 18, "S-008": 18}, "log": [{"ask": [["S-007", 24, 18], ["S-008", 12, 18]], "yes": true}, {"cycles": 18, "write": "S-007"}, {"cycles": 18, "write": "S-008"}], "results": [{"error": "limit"}, {"ok": [["S-007", 24, 18], ["S-008", 12, 18]]}], "status": "done", "text": "Moved 6 to stand 8."}
```

In sample 1 stand 8 may hold 20 and has 12, so 9 more are over the limit and Farid is not asked. The move of 6 is shown as 24 to 18 and 12 to 18, he says yes, nothing has changed, and both cards are written.

## Understand The Problem

- Faults that code can see do not cost Farid any time.
- A no is remembered; a stale proposal is not a no.
- One yes covers both cards, so they change together or not at all.

> **Note:** On the real board the second write can fail too. Then the first must be taken back, or both changes must go into one call.

## Coming Up With The Solution

### Example 1: a morning with two moves

S-02 has 9 and S-05 has 4 of 10 allowed. The agent proposes 5: 9 to 4 and 4 to 9. While Farid thinks, somebody brings 3 cycles to S-05, so it has 7. He says yes, but writing 9 would lose those 3 and the true 12 is over the limit. The result is stale, nothing is written.

**Why this example?** The yes was honest and the numbers were right when he saw them; only time went by.

### Brute force

One loop with a long chain of conditions and a list of refused moves. It does the same, but each new rule makes the chain harder to read.

### Optimal

Keep the loop small: ask for a move, finish on `say`, otherwise add one result. The move of cycles is a function with early returns, in the order of the statement. It keeps both cards that it read, builds the lines from them, asks, reads again and compares the whole cards. Then it writes the numbers after, with the versions it has.

## Writing The Solution

Read the input, call `run_agent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Checking again only the number of cycles, or only the stand that gives. A stand that was closed during those five minutes has the same number of cycles and still must not get more.

**A yes belongs to what was shown; when the ground has moved, ask again.**
