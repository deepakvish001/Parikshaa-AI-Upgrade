## Problem

**Bring every way of writing a name to one form, so that equal names look equal.**

```text
Input
1
{"names": ["MR. RAMESH KUMAR", "ramesh   kumar", "Shri Ramesh Kumar", "dr.s.k.VERMA", "RK nair"]}

Output
{"tidy": ["Ramesh Kumar", "Ramesh Kumar", "Ramesh Kumar", "S K Verma", "R K Nair"]}
```

Three writings of Ramesh Kumar give the same text, and the two names with initials get a space after each initial.

## Understand The Problem

- A dot is only a kind of space here.
- Titles go from the front only, and only as whole words.
- Joined initials are known by having no vowel.

> **Note:** Keep the original name too. The tidy form is for comparing. The bill should show what the patient wrote.

## Coming Up With The Solution

### Example 1: `SMT.  PV  NAIR-RAO`

The words are `smt`, `pv` and `nair-rao`. The first is a title and goes. `pv` has two consonants and becomes `p` and `v`. In `nair-rao` the letter after the hyphen is capital too. The result is `P V Nair-Rao`.

**Why this example?** It needs every rule once and is still short enough to do by hand.

### Brute force

Read the letters one by one, collect words, and keep a flag for the next capital. It works, but each rule is mixed into the loop.

### Optimal

Make small letters and split once. A `while` on the first word drops the titles. A second pass opens up the initials, and `title()` writes the capitals, also after `'` and `-`.

## Writing The Solution

Read the input, call `tidy_name`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per name, c letters and the extra space is O(c).

Common mistake: Using `replace("mr", "")` on the text. Nobody notices until Mridula calls and asks who Idula is.

**Clean names as lists of words, not as strings of letters.**
