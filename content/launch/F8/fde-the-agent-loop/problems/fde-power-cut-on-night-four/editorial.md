## Problem

**Plan a trip night by night so that no power cut makes the operator pay twice for a night that was saved.**

```text
Input
1
{"towns": ["Almora", "Binsar", "Kausani"], "cuts": [{"night": 3, "when": "thinking"}]}

Output
{"asked": [1, 2, 3, 3], "nights": [{"from": "home", "night": 1, "town": "Almora"}, {"from": "Almora", "night": 2, "town": "Binsar"}, {"from": "Binsar", "night": 3, "town": "Kausani"}], "starts": 2}
```

Nights 1 and 2 are on the disk when the power goes. The second start reads them and asks for night 3 only, so `asked` is 1, 2, 3, 3.

## Understand The Problem

- A `write` first empties the file and then fills it, so in between nothing good is there.
- A `rename` has no middle.
- The night in hand may be lost: its answer was never on the disk.

> **Note:** On a real computer the text must also be forced out to the disk before the rename (`flush` and `os.fsync`), and both files must be on the same disk.

## Coming Up With The Solution

### Example 1: a cut during the save of night 2

`plan` holds night 1. The new list goes to `plan.new`, the power goes, and `plan.new` holds half a list. At the start `plan` is read: night 1. Night 2 is asked for again, and `plan.new` is simply written over.

**Why this example?** The broken file is there and does no harm, because nobody reads it.

### Brute force

On paper each cut costs one more call for its night and one more start. That tells what the answer must be, but it does not run the agent.

### Optimal

Read `plan` or begin with an empty list. In a loop ask for the next night, add it, write the whole list to `plan.new` and rename it to `plan`. Each night is one write and one rename.

## Writing The Solution

Read the input, call `plan_nights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n²) per case, for the whole list is written after each night and the extra space is O(n).

Common mistake: Writing over the only good file and catching the error at the next start. Then the program no longer crashes, and quietly begins at night 1 again.

**Never write into the only good copy you have.**
