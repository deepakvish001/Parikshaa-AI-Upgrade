## Problem

**Make a router that sends alerts without knowing what any channel is.**

```text
Input                        Output
4                            ok
sms ravi 98100 9             ok
mail desk desk_box ops       ok
pager night 500 3            98100: "water pum"
alert 4 water pump stopped   desk_box: "[ops] water pump stopped"
                             500: "L4 water pump stopped"
                             took ravi desk night
```

The phone gets the first nine characters, the mailbox gets the tag, the pager gets the level. The level 4 passes the pager's 3, so all three names come back.

## Understand The Problem

- `deliver` answers whether the channel took the alert; a refusal is no error.
- The order of attaching is the order of sending and of the returned names.
- The digest counts its alerts, so asking a channel twice gives a wrong count.

> **Note:** What one class has to know about another is called coupling; here it shrinks to one method.

## Coming Up With The Solution

### Example 1: two phones and a pager

Phone A takes 3 characters, a pager starts at level 7, phone B takes 6. For `fire near gate` at level 5, A posts `fir`, the pager refuses, B posts `fire n`. The names are A and B.

**Why this example?** Two channels of a kind and a refusal in the middle are what the old router could not do.

### Brute force

Give `OldRouter` a list of phones, one of mailboxes, one of pagers. More channels fit in, but the order of attaching is lost, and a new kind needs new fields, a new setter and a new loop.

### Optimal

Move each setting to the class that uses it. The router then holds only names and channels, and `send` is one loop over `deliver`. A new kind of channel is a new class, and the router does not change.

```text
                       «interface»
  AlertRouter  0..*     Channel
  attach      ------>  deliver(level, text)
  detach                  ^    ^    ^    ^
  send                    |    |    |    |
                 SmsChannel    |    |    DigestChannel
                 phone, most   |    |    (the program's)
                     MailChannel    PagerChannel
                     address, tag   number, least
                          |
                          v   every channel holds its Wire
                    «interface» Wire: post(to, text)
```

## Writing The Solution

Make one `AlertRouter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) for an alert to c channels and the extra space is O(c).

Common mistake: Writing the classes and then asking `isinstance` in `send`. The settings have moved, but the router still knows every kind, and a kind from outside is left out.

**Who uses a setting should own it.**
