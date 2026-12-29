## Problem

**Do every step, or take back what was done and say why.**

```text
Input
2
{"steps": [{"tool": "read_order", "arg": "R-310", "undo": null}, {"tool": "hold_item", "arg": "sofa S-4", "undo": "release_item"}, {"tool": "book_lift", "arg": "Tue 10-12", "undo": "cancel_lift"}], "refuse": [{"tool": "book_lift", "arg": "Tue 10-12", "why": "the lift is taken"}]}
{"steps": [{"tool": "hold_item", "arg": "bed B-2", "undo": "release_item"}, {"tool": "book_van", "arg": "Wed 16-18", "undo": "cancel_van"}], "refuse": []}

Output
{"calls": [["read_order", "R-310"], ["hold_item", "sofa S-4"], ["book_lift", "Tue 10-12"], ["release_item", "K-2"]], "result": {"done": false, "failed": "book_lift", "why": "the lift is taken"}}
{"calls": [["hold_item", "bed B-2"], ["book_van", "Wed 16-18"]], "result": {"done": true, "failed": null, "why": null}}
```

In case 1 only the hold has to go back, and it goes back by its number `K-2`, not by the word "sofa S-4".

## Understand The Problem

- The `ref` comes from the answer. Without it nobody can cancel the right van.
- A refused step has changed nothing, so it has no undo.
- A step that only reads is not worth an undo.

> **Note:** There is no big transaction across a stock system, a van company and a building's office. A list of undos is what takes its place.

## Coming Up With The Solution

### Example 1: a bed and a mattress for a student

The bed is held as `K-1`, the mattress as `K-2`, the van is refused. The list holds two pairs. From its end: release `K-2`, then release `K-1`.

**Why this example?** Both holds use the same tool, and only the pairs keep them apart.

### Brute force

Look first which step will be refused, then write the finished list of calls. It is right on paper, but at work nobody knows the refusal before asking.

### Optimal

Walk through the steps. After each answer with `ok` true, add the undo and the `ref` to a list. At the first refusal, call the undos from the end of the list and return the reason. If no refusal comes, the list is simply not needed.

## Writing The Solution

Read the input, call `run_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) per case and the extra space is O(s).

Common mistake: Taking back in the order of doing. The later steps lean on the earlier ones: release the sofa first and for a moment there is a van for a sofa that another customer can take.

**Write down how to go back before you take the next step forward.**
