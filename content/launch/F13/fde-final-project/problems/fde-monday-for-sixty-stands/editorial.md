## Problem

**Decide from the results of six steps whether Monday can happen, for which stands, and what the others need.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n1;Lake Gate;CP-114;31/12/2027;24\n2;Old Market;CP-120;31/12/2026;12\n3;Law College;CP-131;31/12/2027;25\n4;Fort Road;CP-140;31/12/2027;9\n5;Rose Park;CP-150;30/11/2026;8", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}, {"id": "M2", "place": "Old Market", "permit": "CP-120", "allowed": 20}, {"id": "M3", "place": "Law College", "permit": "CP-131", "allowed": 25}, {"id": "M4", "place": "Fort Road", "permit": "CP-140", "allowed": 18}, {"id": "M5", "place": "Rose Park", "permit": "CP-150", "allowed": 22}], "sent": {}, "cards": {}, "trouble": {}, "rules": [{"id": "R1", "text": "Lights must burn from 6 to 10 in the evening. The fine is 250 rupees."}], "golden": [{"id": "G1", "kind": "rule", "question": "What is the fine for no lights?", "want": [["250"]], "source": ["R1"], "replies": [{"text": "The fine is 250 rupees.", "sources": ["R1"]}]}], "moves": [], "verdicts": [], "log": [{"ask": [["S-001", 26, 24], ["S-004", 7, 9]], "yes": true}, {"write": "S-001", "cycles": 24}, {"write": "S-004", "cycles": 9}], "day": "2026-12-07"}

Output
{"decision": "go with some", "ready": ["M1", "M2", "M3", "M4"], "soon": ["M2"], "stop": [], "wait": {"M5": ["permit"]}}
```

In sample 1 four of five records are ready, exactly 80 percent, and nothing stops the start: go with some. The permit of `M5` ended on 30 November, so it waits. `M2` ends on 31 December, 24 days after the start, so it is on the list `soon`.

## Understand The Problem

- The share is out of the master list. A stand that never came in the sheet is still one of the sixty.
- Stoppers and waiting stands are two things: a permit that has ended holds up one stand, a write without a yes holds up all.
- All reasons at once: Meenal phones a stand one time, not three.

> **Note:** Write down now who may change the 80 and the 90, and do not touch them on Sunday evening.

## Coming Up With The Solution

### Example 1: a short log

Farid says yes to S-02 from 9 to 6 and S-05 from 7 to 10. Then come three writes: S-02 to 6, S-05 to 10, S-02 to 6. The first two use up the two lines. The third has no line left, although it looks just like the first, so the start stops with `"approval"`.

**Why this example?** Asking only "was this ever allowed" would let one yes pay for any number of writes.

### Brute force

For every write look back over the log for a line that no other write has used, and for every record search the pairs. For 60 records nobody notices the time, and it is good to check against.

### Optimal

Read the log once with a counter for stand and number after. Then turn `pairs` around and go over the master list: no stand, no card, or a list of facts about the card. What has no reason is ready. The last lines compare whole numbers: 5 times ready against 4 times all.

## Writing The Solution

Read the input, call `go_live`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m + e) and the extra space is O(m + e).

Common mistake: Taking the share from the stands that were matched. 45 of 46 looks like a wonderful Monday, while 14 stands are not on the page at all.

**Count against the list of all, name every reason, and let one unapproved write stop the show.**
