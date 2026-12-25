## Problem

**How can a reused builder make props that stay exactly as they were when built?**

```text
Input      Output
7          1:mask:10:red
B mask     2:mask:10:red,gold
T 1 red
X 1
T 1 gold
X 1
S 1
S 2
```

The first build happens with only `red`. Adding `gold` to the builder afterwards must not reach that prop.

## Understand The Problem

- A builder is an ordinary changing object; a prop is not.
- Ids count props only, from both ways of making one.

> **Note:** `Builder` is `static`, so it needs no prop to exist first.

## Coming Up With The Solution

### Example 1: one builder, two props

Start a builder `flag`, add the tag `green` and build. Add `white` and build again. If the two props shared the builder's list, the first card would read `green,white`. With a copy, prop 1 keeps `green` and prop 2 has both.

**Why this example?** it shows that the danger is the shared list, not the field.

### Brute force

Make the card text at build time and keep only that. It is safe, but then `withTag` has to cut the string apart to add a tag.

### Optimal

`Prop` has only `final` fields and a private constructor. A nested `static class Builder` may call that constructor. `build` passes `new ArrayList<>(tags)`, and `withTag` also copies before adding. A `static` counter in `Prop` gives ids, because it belongs to the class and not to one prop.

## Writing The Solution

Make one `Prop`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * tags) and the extra space is O(q * tags).

Common mistake: thinking `final List<String> tags` is enough. The list can still receive `add`.

**Copy what can change before you keep it.**
