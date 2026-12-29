## Problem

**Read a search text into filters that can test a photo and write themselves back as text.**

```text
Input                                Output
6                                    p1 p3
photo p1 sea family                  sea and ( family or night )
photo p2 hill
photo p3 sea night
read f sea and ( family or night )
find f
show f
```

`p1` and `p3` have `sea` and one of the other two tags; `p2` has no `sea`. In the text the `or` stands inside an `and`, so it needs its brackets.

## Understand The Problem

- The three words have an order: `not` first, then `and`, then `or`. Brackets start again from the loosest one.
- Brackets are not kept. They only shape the tree, and `show()` finds out where they are needed.
- `strength()` is all a filter has to know about its parts to write them.

> **Note:** A reader with one method for each level is called recursive descent.

## Coming Up With The Solution

### Example 1: a small query

In `a or not b and c` the method for `or` first asks for one `and` group and gets `a`. After the word `or` it asks for the next group. That one gets `not b`, sees `and`, and adds `c`. The tree is `Or(a, And(Not(b), c))`, shown without any brackets.

**Why this example?** All three levels meet in six words.

### Brute force

Work out the text again for each photo with a stack of marks. It is right for texts, but the program also builds filters from other filters, and those have no text.

### Optimal

Each kind of filter is a class with the same three methods, so any filter fits into any other, also the program's `Xor`. The reader has one method for each level and only builds the tree. Testing a photo and writing the text are done by the filters themselves.

```text
  FilterReader --- makes ---> «interface» Filter <-------------+
  read(text)                  matches(photo)                   |
                              show(), strength()               |
                               ^    ^    ^    ^    ^           |
          +--------------------+    |    |    |    +--------+  |
          |          +--------------+    |    +------+      |  |
         Tag        Not                 And          Or    Xor |
       strength 4   3                   2            1      0  |
                    | inner             | left,right |         |
                    +-------------------+------------+---------+
  Xor is the program's.
```

## Writing The Solution

Make one `FilterReader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(words) for a text, O(parts) for a photo and the extra space is O(parts).

Common mistake: Asking `isinstance` or `instanceof` in `show()` to find out who needs brackets. The first filter written by somebody else comes out without them, and the text means something different.

**Let the reader know the order of the words, and let each filter know itself.**
