## Problem

**Fill every known slot of a template once, and leave all other text alone.**

```text
Input                       Output
2                           Welcome Asha Rao on Friday!
chief Asha Rao              FridayFriday at {venue}
day Friday
2
Welcome {chief} on {day}!
{day}{day} at {venue}
```

In the first line `{chief}` becomes `Asha Rao` and `{day}` becomes `Friday`. In the second line both copies of `{day}` are filled, and `{venue}` has no value, so it stays with its braces.

## Understand The Problem

- A slot is only small letters between two braces.
- A name can appear many times, or not at all.
- The inserted words are final: they are not slots, even if they look like one.

> **Note:** a string never changes; `replace` hands you a new one.

## Coming Up With The Solution

### Example 1: words that look like a slot

Let `a` mean `{b}` and `b` mean `hi`, and take the template `{a} {b}`. One pass finds `{a}` first and puts `{b}` there. It then moves on after the old slot, finds the real `{b}` and puts `hi`. The result is `{b} hi`. Replacing name by name would turn the new `{b}` into `hi` too.

**Why this example?** it shows that the order of the names must not matter.

### Brute force

Walk the template by hand. At every `{` read letters until the next character is not a letter, check for `}`, and look up the name. It is correct, but it is many lines with several indexes to get right.

### Optimal

A regular expression `\{([a-z]+)\}` with the `g` flag describes every slot. Give `replace` a function: it runs once per slot, gets the match and the name, and returns the value from the map, or the match itself when the name is unknown. What a function returns is inserted literally, so `$` has no special meaning.

## Writing The Solution

Read the input, call `fillBanner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * L) and the extra space is O(L).

Common mistake: passing the value as a plain string to `replaceAll`, where `$&` means "the matched text".

**When the replacement depends on what was found, pass a function.**
