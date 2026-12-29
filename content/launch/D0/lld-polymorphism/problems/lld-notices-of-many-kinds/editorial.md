## Problem

**Let one board read out notices of any kind with a single call.**

```text
Input                  Output
4                      lost bottle, ask in room 7
lost 1 bottle 7        match reds vs blues at 4
match 1 reds blues 4   lost bottle, ask in room 7
announce 1             match reds vs blues at 4
announce 1
```

Board 1 holds a lost notice and a match notice. Each builds its own line, and the lines come in the order of pinning, twice.

## Understand The Problem

- `Notice` is a promise: whatever has `text()` can be pinned.
- The fields differ from class to class, and the board never sees them.
- `announce()` returns a list and changes nothing on the board.

> **Note:** Calling one method and letting the object choose what happens is called polymorphism.

## Coming Up With The Solution

### Example 1: a hostel board on two evenings

The board holds a lost umbrella and an exam that is 2 days away. The first evening it says "in 2 days". A day passes and it says "in 1 days". The line about the umbrella is the same both times.

**Why this example?** It shows that the board must ask again each time and may not remember an old answer.

### Brute force

Give every notice a word for its kind and let `announce()` build each line with an `if`. That works for lost and match. The exam has no branch, and each new kind makes the method longer.

### Optimal

Put the words of a line next to the data they need: `LostNotice` knows item and room, so it writes that line. The board keeps the notices themselves in a list and asks each for `text()` at every announcement. Then a new kind is only a new class, and a text that changes is always fresh.

```text
       «interface»
         Notice <------------- NoticeBoard
         text()        0..*    pin(notice)
        ^    ^    ^            announce()
        |    |    |
  LostNotice |  ExamNotice (the program's)
         MatchNotice
```

## Writing The Solution

Make one `NoticeBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for an announcement and the extra space is O(n).

Common mistake: Calling `text()` in `pin` and keeping the words. It looks the same until a notice changes its mind the next day.

**Keep the objects and ask them when you need the answer.**
