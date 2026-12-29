## Problem

**Rebuild two versions of a test set and compare two runs on what did not change between them.**

```text
Input
1
{"log": [{"v": 1, "op": "add", "id": "G1", "text": "white fly on cotton", "answer": "yellow traps"}, {"v": 1, "op": "add", "id": "G2", "text": "when to sow gram", "answer": "in October"}, {"v": 2, "op": "add", "id": "G3", "text": "seed rate for onion", "answer": "8 kg an acre"}, {"v": 2, "op": "add", "id": "G4", "text": "salt in the soil", "answer": "send a soil sample"}], "old": {"v": 1, "passed": ["G1", "G2"]}, "new": {"v": 2, "passed": ["G1", "G2"]}}

Output
{"fair_new": [2, 2], "fair_old": [2, 2], "new": [2, 4], "old": [2, 2]}
```

The whole scores are 2 of 2 and 2 of 4, which looks bad. Only G1 and G2 are in both versions, and on them nothing got worse. The two new questions show an old weakness.

## Understand The Problem

- A `fix` names only what is new; the other part comes from before.
- Entries with a `v` above the run's version did not exist for that run.
- Fair is about the end result in both versions and not about how often an entry touched the question.

> **Note:** Every score the line reports should carry the version of the set: "41 of 50 on version 3". Without it nobody can compare it later.

## Coming Up With The Solution

### Example 1: a question that is corrected twice

G1 has the answer "cut early" in version 1, "wait" in version 2, and "cut early" in version 3. Between versions 1 and 3 it is fair, between 1 and 2 it is not. A run on version 2 is compared with nothing here.

**Why this example?** It shows that the two end states decide.

### Brute force

For each id read the log from the start for each version. With 3000 entries and 1500 ids that is about nine million steps for one question from the funder.

### Optimal

Play the log once up to the old version and once up to the new one, each into its own dict of text and answer. A fix makes a new record, so the versions share nothing. Fair ids are in both dicts with equal records, and the scores are counted over them.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Trusting the id. It says that it is the same row, not that the row still asks the same thing.

**Two scores can be compared only over questions that are equal in both sets.**
