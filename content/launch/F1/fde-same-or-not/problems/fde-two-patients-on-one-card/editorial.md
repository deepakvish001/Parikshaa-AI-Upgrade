## Problem

**Join cards so that any merge can be taken back later without losing what happened since.**

```text
Input
1
{"ops": [["add", 11, {"name": "Asha Rao", "phone": "9820012345", "power": "-1.50"}], ["add", 12, {"name": "Usha Rao", "phone": "9820012345", "power": null}], ["merge", 11, 12], ["visit", 11, "glasses 4 May"], ["show", 12], ["undo", 1], ["show", 12]]}

Output
[1, {"name": "Asha Rao", "number": 11, "phone": "9820012345", "power": "-1.50", "visits": ["glasses 4 May"]}, ["glasses 4 May"], {"name": "Usha Rao", "number": 12, "phone": "9820012345", "power": null, "visits": []}]
```

While they are one card, 12 shows the data of 11. After the undo it has its own fields again, and the visit of 4 May is named for a question.

## Understand The Problem

- A visit follows the number on its slip, a changed field stays on the living card.
- Merges can be undone in any order, not only the last one.
- `undo` returns doubtful notes. It does not decide about them.

> **Note:** Keep who merged, when and why with each merge. The first question after a wrong one is how many others the same rule has made.

## Coming Up With The Solution

### Example 1: three cards in a chain

Card 3 goes into 2, then 2 goes into 1. Undo the first merge: only the link from 3 to 2 is cut. Card 2 is still inside 1, and 3 stands alone with its own phone and visits.

**Why this example?** A saved copy of card 2 from before the first merge would have lost its place inside card 1.

### Brute force

Write everything into a log and work out each answer from the start: who is inside whom, which notes belong to it. It is right and easy to check, but each `show` reads the whole history.

### Optimal

Give each card its own fields, its own notes with a running count, a link upwards and a list of the cards inside. `merge` sets one link between two living cards. `show` collects from the card downwards and sorts the notes by their count. `undo` cuts the link and reads the notes of the kept card after the merge's count.

## Writing The Solution

Make one `Cards`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + v log v) for a show of k cards with v visits; the other calls follow one chain of links and the extra space is O(q).

Common mistake: Filling the empty fields of the kept card during the merge. It looks the same until the undo, and then nobody knows whose phone that was.

**Store what was said, compute what is shown, and every decision stays open.**
