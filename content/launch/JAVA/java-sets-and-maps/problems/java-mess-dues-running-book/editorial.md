## Problem

**How can a book keep every student's due, count only the open ones, and compare two dues correctly?**

```text
Input          Output
5              60 1
eat asha 60    60 2
eat om 60      100 2
eat asha 40    0 1
pay om 60      false 1
same asha om
```

asha gets 60 and then 40 more, so 100. om goes from 60 to 0 and leaves the open list. 100 and 0 are not equal.

## Understand The Problem

- A due can be positive or negative; only zero is closed.
- A missing name and a closed name both mean `0`.
- `open` counts names, not commands.

> **Note:** a payment by a new name opens a negative due.

## Coming Up With The Solution

### Example 1: advance money used up

kiran pays 200 before eating: the key is new, so `merge` stores -200 and one due is open. kiran eats 150: the function sees -200 and 150 and stores -50. kiran eats 50: the sum is 0, the function returns `null`, the key disappears and no due is open.

**Why this example?** it shows a negative due, and the key leaving the map at zero.

### Brute force

Keep all entries in a list and add up those of a name each time. With 20000 commands this reads about 200000000 entries, and counting the open names is slower still.

### Optimal

Keep a `HashMap<String, Integer>` with one total per name. `merge(name, amount, f)` puts the amount if the name is missing, else replaces the old value with `f(old, amount)`. Let `f` return `null` when the sum is zero; the map then removes the key, so `size` is the number of open dues. Paying is the same call with a negative amount. `getOrDefault` answers `0` for a missing name. For `sameDue`, turn both values into `int` before using `==`.

## Writing The Solution

Make one `DuesBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: comparing `dues.get(a) == dues.get(b)`; these are `Integer` objects, and above 127 two equal numbers are usually two different objects.

**`merge` changes a total in one call, and `==` on `Integer` objects does not compare numbers.**
