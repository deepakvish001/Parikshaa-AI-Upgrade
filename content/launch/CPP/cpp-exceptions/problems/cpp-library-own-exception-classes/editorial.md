## Problem

**How do you make exceptions that carry numbers and still work with the standard handlers?**

```text
Input   Output
2 3 4   lent 2
1 1 2   member 1 is over by 3 | extra 3
1 1 4   no member 5 | id 5
1 5 1   member 2 is over by 1 | extra 1
1 2 4   worst: member 1 is over by 3 | member 1
```

The second request would leave member 1 with 6 books against a limit of 3, so the extra is 3. The stranger 5 gets the other class. The last line repeats the kept copy with the larger extra.

## Understand The Problem

- Which handler catches an object depends on its base classes.
- A copy of an exception object must keep its own numbers and message.

> **Note:** `what()` returns a pointer, so the text must live inside the object.

## Coming Up With The Solution

### Example 1: one error, two handlers

Take a limit of 5 and a request for 7 books by member 4. The object holds 4 and 2 and the text `member 4 is over by 2`. A handler for `LimitError` can print `extra()`. A handler for `runtime_error` or `exception` sees only `what()`, and still gets the same text.

**Why this example?** one object serves a caller who knows the class and a caller who knows only the standard base.

### Brute force

Throw an int or a string. No handler for `std::exception` catches it, only one number fits, and each catching place must build the text again.

### Optimal

For `LimitError`, build the message in the initializer and hand it to `runtime_error`, which stores it safely; keep the two numbers in members. `NoMember` derives from `exception`, which stores nothing, so keep a `string` member and override `const char* what() const noexcept`. Writing `override` makes the compiler refuse a wrong signature.

## Writing The Solution

Make one `LimitError`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: forgetting to override `what()` in a class derived from `std::exception`: the handler then prints a default text.

**Derive from a standard class, and mark `what()` with `override`.**
