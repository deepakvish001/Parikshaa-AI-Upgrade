## Problem

**How can a parent share one method and still force every child to write two others?**

```text
Input     Output
3         Letter 10
L 30 0    Parcel 67
P 700 1   refused
BASE
```

The letter needs two blocks of 20 grams. The parcel is 500 grams plus one more block, and registered. The last line tries to make the parent and is refused.

## Understand The Problem

- `slip` is written once, in the parent, and calls methods that only children have.
- The three attempts test when the error comes: at making the object, not later.

> **Note:** an exact multiple of 20 or 500 grams does not start a new block.

## Coming Up With The Solution

### Example 1: a heavy parcel

Take a registered parcel of 1200 grams. The first 500 grams cost 40. The next 500 start one block and the last 200 start another, so the charge is 60. `slip` asks `kind()`, gets `Parcel`, asks `charge()`, adds 17 and returns `Parcel 77`.

**Why this example?** the parent's `slip` did the registering without knowing which child it was serving.

### Brute force

Skip the classes: branch on the letter of the query and print `refused` for the attempts. It gives these outputs, but every new kind of mail means editing that chain, and nothing stops a half-written kind.

### Optimal

Make `Mailpiece` a child of `ABC` and put `@abstractmethod` above `kind` and `charge`. Python then keeps a list of the missing methods for every class, and refuses to create an object while the list is not empty. `slip` is a normal method: it calls `self.kind()` and `self.charge()`, and Python picks the child's versions. Rounding up is `(w + 19) // 20`.

## Writing The Solution

Make one `Mailpiece`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `raise NotImplementedError` in the parent. The parent and a half-written child are then created without any complaint, and the error shows up only when the missing method is called.

**An abstract method is a promise that Python checks when the object is made.**
