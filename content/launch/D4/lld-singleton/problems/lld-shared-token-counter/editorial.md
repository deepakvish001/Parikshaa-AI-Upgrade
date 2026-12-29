## Problem

**Share one count among many desks, and keep what belongs to a single desk inside that desk.**

```text
Input      Output
4          eye-1
call eye   ear-2
call ear   eye-3
call eye   3
last eye
```

The desks take 1, 2 and 3 in turn from the same counter, and the eye desk remembers its own last number, 3.

## Understand The Problem

- The count has one owner, `TokenCounter`. Nobody else adds to it.
- `lastToken()` is about one desk object, so it is a normal field, not a static one.
- The kiosk never touches a desk, so a count kept in `Desk` misses its tokens.

> **Note:** Only the counter is a singleton; there may be any number of desks.

## Coming Up With The Solution

### Example 1: two ticket windows at a village fair

Window `east` sells 1, a volunteer takes 2 from the roll, window `west` sells 3. East still says its last ticket is 1. East closes and opens again: its last is 0, and its next ticket is 4.

**Why this example?** The volunteer and the new window show which number is shared and which is not.

### Brute force

Give each desk its own count. It is simple and wrong at once: both desks start with 1 and the same number is called twice.

### Optimal

Ask for each number whose it is. The running count is everybody's, so it lives in the one object behind `getInstance()`. The last number is the desk's, so it is a field of `Desk`. `callNext()` joins the two in one line: take, remember, return.

```text
  Desk "eye"                TokenCounter (one object)
  - name, last  --------->  - one (static), count
                            + getInstance() (static)
  Desk "ear"                + nextToken(), given()
  - name, last  --------->        ^
  + callNext, lastToken           |
                            kiosk (the program's)
```

## Writing The Solution

Make one `TokenCounter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(d) for d desks.

Common mistake: A static count inside `Desk`. It looks right while only desks give tokens. The kiosk goes straight to the counter, and then two people hold the same number.

**Share the one thing that is common, and nothing more.**
