## Problem

**Let an expense climb from officer to officer until one of them may approve it.**

```text
Input                Output
7                    asha
officer asha 500     binod
officer binod 5000   nobody
next asha binod      4000
claim asha 300
claim asha 4000
claim asha 9000
signed binod
```

300 is within Asha's limit. 4000 is not, so she asks Binod, who may. 9000 is too much for both, and with nobody above Binod the answer is `nobody`. Only the 4000 is in Binod's sum.

## Understand The Problem

- The caller speaks to one officer and does not know who will answer.
- Being away is not a refusal: the expense goes on as if it were over the limit.
- The sum belongs to the one who approves, not to those who passed the expense on.

> **Note:** This is the chain of responsibility: a row of objects with the same method, where each one decides or hands on.

## Coming Up With The Solution

### Example 1: a school trip fund

The class teacher may approve 200, the vice principal 100 and the principal 900. An expense of 150 is within 200, so the teacher signs it. An expense of 700 passes the teacher and the vice principal, and the principal signs it.

**Why this example?** A limit in the middle may be smaller, so the order of the chain matters and not the size of the limits.

### Brute force

Write one function that goes over a list of officers and compares limits. It is short, but it must know what each approver looks like inside. The board has no limit, so the function needs another `if` for it.

### Optimal

Give each `Officer` the own limit, the own sum and one reference to an `Approver` above. `approve` tests the own rule, and otherwise returns `next.approve(amount)`. The officer sees only the interface, so a board, a computer or a committee can stand there. The chain can be linked anew while the program runs, because no one else keeps a copy of the order.

```text
            «interface»
             Approver <-----------+
          approve(amount)         | next, 0..1
            ^        ^            |
            |        |            |
         Officer   Board          |
            |      (the program's)|
            +---------------------+
     setNext, setAway, approve, total
```

## Writing The Solution

Make one `Officer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a claim that passes k people and the extra space is O(k).

Common mistake: Asking what the next one is, or reading its limit to choose early. It works while everybody is an `Officer` and fails with the first `Board`.

**Decide what you may decide, and hand the rest on without looking who takes it.**
