## Problem

**Let several phones type without waiting for each other, and still bring all of them to one text.**

```text
Input       Output
7           [chat]
2 cat       [chats]
ins 1 1 h   [chats]
ins 2 3 s   [chats]
up 1        final
up 2        [chats]
down 1 2    [chats]
down 2 1    [chats]
```

Phone 2 typed its `s` at 3 of `cat`. On the server the `h` is already in, so the same place is now 4. Without that step the server would show `chast`.

## Understand The Problem

- A position is only true for the text on which it was made. `transform` carries it over to another text.
- The server gives the one order. A phone shows its own words at once and fits the others in around them.
- A phone has one change on its way at a time. So the server never has to rewrite a change past an earlier one of the same phone.

> **Note:** A change that became `"none"` is still placed and still comes back. Its phone is waiting for it before it sends again.

## Coming Up With The Solution

### Example 1: an arrival past two waiting changes

Phone 1 shows `abc`, types `x` at 0 and then deletes the `b`, which is now at 2: `xac`. Now phone 2's insert of `y` at 3 arrives. Past the `x` it becomes 4, past the delete 3: the screen shows `xacy`. The waiting `x` stays at 0 and the delete at 2, since both lie before the `y`.

**Why this example?** Each step moves both sides by one change only, and `transform` never sees more than two changes made on the same text.

### Brute force

Number the letters, do the other change, and look where the place went; build the whole screen anew for each arrival. Right, but every arrival costs the length of the notice for each waiting change.

### Optimal

Write `transform` as four small cases and test every pair both ways on short texts. In `place`, go through the changes that the phone had not seen. In `arrived`, walk along the waiting changes: rewrite the waiting one past the arrival and the arrival past the waiting one, both from their old forms.

## Writing The Solution

Read the input, call `transform`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per transform, O(waiting changes) per arrival and the extra space is O(changes).

Common mistake: Settling a tie by who comes second. The server and the phone meet the two changes in opposite order, so each moves a different one. The rule must read something that both sides know, here the phone's number.

**Let one server fix the order, and make `transform` give the same text whichever way round two changes are met.**
