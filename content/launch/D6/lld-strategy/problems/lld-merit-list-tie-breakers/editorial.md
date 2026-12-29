## Problem

**Build the order of a merit list from small rules that know nothing of each other.**

```text
Input                Output
9                    dev bilal esha
add esha 40 50 12    1
add bilal 50 40 13   2
add dev 60 45 12
marks total
marks maths
use
names
rank dev
rank bilal
```

Total puts Dev first and says 0 for the other two. Only then maths is asked, and it puts Bilal before Esha.

## Understand The Problem

- A rule has three answers: before, after, and "I cannot decide".
- `Reversed` and `InOrder` are rules that hold rules, so they fit wherever a rule fits.
- A shared rank means that the rule says 0, not that the names stand side by side.

> **Note:** This is strategy with a composite: many strategies behave like one.

## Coming Up With The Solution

### Example 1: two runners and a photo

Ravi and Sana both ran 12 seconds, Ravi is 11 and Sana is 10. The rule for time says 0. The rule for the younger one says Sana. Without the second rule both have rank 1.

**Why this example?** The second rule speaks only because the first one could not decide.

### Brute force

Write one compare function with nested ifs. It is as quick to run. But total, maths, age and name can be ordered in dozens of ways, and each way is one more function with the same lines.

### Optimal

Each class holds one comparison. `InOrder` holds a list of its own and stops at the first answer that is not 0. `Reversed` asks its rule with the students exchanged, so 0 stays 0. `MeritList` knows only one `Rule` and does not know whether it is small or built of ten. A new order is a new list, not a new class.

```text
   MeritList ------------> «interface» Rule <--------------+
   add, setRule,       1   compare(a, b)                   |
   names, rank              ^        ^                     |
      | 0..*                |        |                     |
      v               +-----+----+   +--- Reversed -- 1 ---+
   Student            |     |    |   |                     |
   name, age,         |     |    |   +--- InOrder -- 0..* -+
   marks(subject)     |     |    |
            HigherMarks  ByName  Younger (the program's)
```

## Writing The Solution

Make one `InOrder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s log s · k) for a list, O(s · k) for a rank and the extra space is O(s + k).

Common mistake: Adding up the answers of the rules. It works while they answer only -1, 0 and 1 and agree, and it breaks when a later rule answers 40.

**When a list of rules is itself a rule, small rules are enough for every order.**
