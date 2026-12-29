## Problem

**Say everything that is wrong with a password, with a separate rule about length for each page.**

```text
Input                Output
3                    yes
page login 6         short no-digit
good login river42
check login ab
```

`river42` breaks no rule. `ab` is under 6 characters and has no digit, so the list holds two words.

## Understand The Problem

- The two rules never change while the program runs. Only the least length differs from page to page.
- That number belongs to the object, never to the class.
- A new list for each call means that the caller may do with it what he likes.

> **Note:** The engine was not wrong as an idea. It was an answer to a question that nobody had asked.

## Coming Up With The Solution

### Example 1: a school page and an office page

`school` wants 3 characters and `office` wants 5. For `a1b` the school answers `-` and the office answers `short`. For `abcd` the school answers `no-digit` and the office answers `short no-digit`.

**Why this example?** The same password gets two answers, which works only when each checker keeps its own number.

### Brute force

Repair the engine: give each checker its own table and collect all the failures. The answers are right, but a reader must go through three classes to find two conditions.

### Optimal

One field and two `if`s, in the order in which the words are wanted. `isGood` asks `problems` for its list, so the rules stand in one place only. A third rule would be a third `if`.

```text
  before:  PasswordChecker --> RuleEngine --> 0..* PasswordRule
                               (one shared table)

  after:   PasswordChecker
           least
           problems(password), isGood(password)
```

## Writing The Solution

Make one `PasswordChecker`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for a password and the extra space is O(1).

Common mistake: Keeping the least length or the list of rules in a static field. With one page it looks right. The second page changes the first one without a word.

**Write the two rules you have, and build the engine when the tenth one comes.**
