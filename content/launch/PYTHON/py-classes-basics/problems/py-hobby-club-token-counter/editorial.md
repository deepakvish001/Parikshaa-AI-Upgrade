## Problem

**Write a club class with a private member list and a token counter shared by all clubs.**

```text
Input      Output
6          1
N art      2
N chess    art: asha
J 1 asha   chess: ravi
J 2 ravi   2
L 1
L 2
```

Asha joins the art club and gets token 1. Ravi joins the chess club and gets token 2, because the roll is common. Each list shows one name, and the final line shows 2.

## Understand The Problem

- Members are private: the same student may be in several clubs.
- Tokens are shared: they never restart, not even when a new club opens.
- A second join of the same club returns `0` and uses no token.

> **Note:** the program reads `HobbyClub.issued` from the class itself.

## Coming Up With The Solution

### Example 1: a late club

Open a drama club; `meena` joins and gets 1. `john` joins and gets 2. Now open a music club. Its list is empty and `issued` is still 2. `meena` joins music and gets 3. She is in both clubs, with two tokens.

**Why this example?** opening a club in the middle shows whether the list is fresh and the counter is kept.

### Brute force

Without a class, one counter variable and a list of lists do the job. The class version must keep the same two kinds of data: one per club and one for all of them.

### Optimal

A value in the class body exists once. That is right for the counter and wrong for the list. So `members = []` goes into `__init__`, where every new club makes its own. The counter stays in the class body and is raised with `HobbyClub.issued += 1`. Writing `self.issued += 1` reads the class value, adds one and stores the result on the object, so the class value never changes. The check `student in self.members` walks one list.

## Writing The Solution

Make one `HobbyClub`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(q).

Common mistake: putting the list in the class body; a student who joins one club then appears in all of them.

**Ask of every value whether it belongs to one object or to the class.**
