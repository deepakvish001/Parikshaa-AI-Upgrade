## Problem

**List the first fault of every box in a filled form, and every name the form does not know.**

```text
Input                                                                                                                                                                                                                                                     Output
2                                                                                                                                                                                                                                                         3
[{"name":"train","type":"int","must":true,"low":10000,"high":99999,"words":null},{"name":"class","type":"text","must":true,"low":null,"high":null,"words":["sleeper","chair"]},{"name":"seats","type":"int","must":true,"low":1,"high":6,"words":null}]   train missing
{"seats":6,"class":"Sleeper","coach":"B2"}                                                                                                                                                                                                                class word
[{"name":"tatkal","type":"flag","must":true,"low":null,"high":null,"words":null},{"name":"fare","type":"number","must":false,"low":0,"high":null,"words":null}]                                                                                           coach unknown
{"tatkal":false}                                                                                                                                                                                                                                          0
```

`train` is absent, `Sleeper` is not the listed word because of its capital letter, and `coach` is not on the form. The second form is good: `false` is an answer, and `fare` need not be filled.

## Understand The Problem

- Being absent and being filled with something empty are different things.
- A box reports one fault only, so a text in a number box is never compared with the limits.
- The limits themselves are allowed.

> **Note:** The list goes back to the model, which can repair the named boxes. That is why the fault words are fixed and short.

## Coming Up With The Solution

### Example 1: a hotel form

The box `nights` is an `int` from 1 to 14. The value 14 is fine and 15 is a `range` fault. The value `True` is a `type` fault, although Python would say that `True` is between 1 and 14.

**Why this example?** The same box meets three different ends with values that look almost alike.

### Brute force

Search the whole call for every box, and the whole form for every name. With 200 boxes and 400 names this still runs, but it does the same search again and again.

### Optimal

Walk through the form in order. Look the name up in the dictionary; if it is absent, report it only when the box must be filled. Then test the exact type, and only after that the limits or the list of words. Leave the box at its first fault. At the end walk through the call and report names that are not in the set of the form's names.

## Writing The Solution

Read the input, call `check_form`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b + c) and the extra space is O(b + c).

Common mistake: Writing `if not call.get(name)` for "missing". It throws away 0, `False` and the empty text, which are real answers.

**First ask if it is there, then what it is, and only then if it is good.**
