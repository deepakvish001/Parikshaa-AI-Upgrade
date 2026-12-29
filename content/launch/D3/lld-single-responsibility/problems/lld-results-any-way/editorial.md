## Problem

**Let the student hold marks and let an office send them through any number of ways.**

```text
Input                Output
6                    sms: asha 72 pass
mark asha maths 80   mail: asha 72 pass
mark asha hindi 65   sent 2
way day sms 5        72
way day mail 5
send day asha
average asha
```

145 divided by 2 is 72 after rounding down. Two ways stand in the list of the day office, both deliver, so the office returns 2.

## Understand The Problem

- `Student` answers questions about marks. It never sees a phone.
- `Way` is a promise: whoever can `deliver` can stand in the list.
- A refusal is an answer, not the end of the round.

> **Note:** Data and sending change for different reasons, so they live in different classes.

## Coming Up With The Solution

### Example 1: a coaching class with a phone and a wall

The phone has no texts left, the wall takes everything. Neha has 40 and 50, so the text is `neha 45 pass`. The phone refuses, the wall delivers, and the office returns 1.

**Why this example?** The refusing way stands first, and the wall still gets its text.

### Brute force

Give `Student` a method for each way: `sendSms`, `sendMail`, `sendBoard`. It is quick to write. Soon the class with the marks knows phone limits and boards, and each new way opens it again.

### Optimal

`Student` keeps the marks in a map by subject. `ResultOffice` keeps a list of `Way` objects. `send` asks the student three questions, builds the text once and walks through the whole list, counting the `true` answers. A new way is a new class outside; both of yours stay closed.

```text
  Student                                «interface»
  name, addMark  <------ ResultOffice ------> Way
  average, passed  asks  addWay, send   0..*  deliver(text)
                                               ^
                                               |
                                    LimitedWay (the program's)
```

## Writing The Solution

Make one `ResultOffice`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + w) for a send, s subjects and w ways and the extra space is O(s + w).

Common mistake: Stopping at the first `false`, as if one refusal meant that all is lost. The ways are independent, so each one gets its turn.

**A class that holds data should not know how the data travels.**
