## Problem

**How do you throw an error that carries how many seats are missing, and catch only that kind?**

```text
Input   Output
2 4     booked 3
5 2     waitlist 2
1 1 3   SeatError: coach 2 is short by 1 | coach 2 short 1 | true
2 1 4   booked 2
1 2 3
2 2 2
```

After booking 3 of 5 seats, coach 1 has 2 left, so a request for 4 is waitlisted by 2. A direct booking of 3 in a coach with 2 seats lets the `SeatError` reach the program, which prints its name, message and fields.

## Understand The Problem

- An error is an object, so your own class can give it extra fields.
- `super(message)` fills `message`; `name` stays `Error` until you change it.
- `instanceof` tells which class made the error.

> **Note:** a coach that does not exist is a different mistake and must not be turned into a waitlist.

## Coming Up With The Solution

### Example 1: two kinds of failure

Take one coach with 6 seats and ask for 10. `free` is 6, so a `SeatError` with `short` 4 is thrown before `take` is called, and the 6 seats stay. In `request` the test `instanceof SeatError` is true, so it returns `waitlist 4`. Now ask for coach 9. `free` throws a `RangeError`, the test is false, and the error is thrown again.

**Why this example?** the same `catch` block receives both errors, and only the test keeps them apart.

### Brute force

Throw a plain `Error` with a sentence, and later cut the number out of that sentence. It works until somebody changes a word in the message, and it cannot tell your errors from others safely.

### Optimal

Make a subclass of `Error`. Its constructor passes the sentence to `super`, sets the name and stores the numbers. `reserve` throws it before touching the chart. `request` catches, returns a waitlist text for that class only, and rethrows everything else unchanged.

## Writing The Solution

Make one `SeatError`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: catching every error and reading `e.short`, which prints `waitlist undefined` for a wrong coach.

**Catch what you understand, and pass on what you do not.**
