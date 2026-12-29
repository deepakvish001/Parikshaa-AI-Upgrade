## Problem

**Put scanned part codes right with the help of the list of codes that exist.**

```text
Input
1
{"text": "Fit the ring TR-2O51 for the pump and keep one TR-Z077 as a spare", "codes": ["TR-2051", "TR-2077", "TR-3051"]}

Output
{"ask": [], "text": "Fit the ring TR-2051 for the pump and keep one TR-2077 as a spare"}
```

`TR-2O51` and `TR-2051` have the same form, and no other code has it. So the change is safe.

## Understand The Problem

- The common form is only for comparing. It is never written into the text.
- A word that is a code already needs no help, even if it has a twin.
- `ask` is part of the answer: it is the list of papers to look at.

> **Note:** Keep the scanned text beside the mended one. If a rule turns out to be wrong, you can start again.

## Coming Up With The Solution

### Example 1: codes SL-20B, SL-208 and TR-15

`TR-lS` has the form TR-15, which one code has, so it becomes `TR-15`. `SL-2OB` has the form SL-208. Two codes have it, so it goes to `ask`. `SL-20B` is a code and stays.

**Why this example?** The three words show the three cases of the rule.

### Brute force

Hold each word against every code, sign by sign. For 60 words and 200 codes that is fine. For a million words and 40000 codes it is not.

### Optimal

Map every sign to the first of its group. Store the codes in a dict under their forms. For a word, cut the signs at its ends, ask whether it is a code, and look up its form. One code: replace. Two or more: ask. The dict makes each word one lookup.

## Writing The Solution

Read the input, call `read_codes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for n signs in the line and the list and the extra space is O(c) for c codes.

Common mistake: Replacing O by 0 in the whole text. The code is mended, and "Oil" becomes "0il", which nobody can search for.

**Let the list of real codes decide, and say so when it cannot.**
