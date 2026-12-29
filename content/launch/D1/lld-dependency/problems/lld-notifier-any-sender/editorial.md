## Problem

**Tell the followers of an order about its status through any sender, and keep what was not delivered.**

```text
Input              Output
7                  yes
follow o7 asha     yes
follow o7 bina     no
follow o7 asha     2
change o7 packed   0
change o7 packed   asha: o7 is packed, bina: o7 is packed
log                0
waiting
```

asha and bina follow o7 and both hear that it is packed. The same status again is no news, so the fake is not called and nothing waits.

## Understand The Problem

- The notifier decides who, what and when. The sender only knows how.
- `send` answers with `true` or `false`, and that answer is all the notifier learns about the delivery.
- A waiting message is a person and a finished text, not a promise to look at the order later.

> **Note:** The important class depends on an interface, and the detail depends on it too. That is dependency inversion, the D in SOLID.

## Coming Up With The Solution

### Example 1: a tailor who tells customers about their clothes

Ravi and Sita follow `coat`. Ravi is off. The coat is `cut`: one message is delivered, one waits. Then it is `sewn`: again one of each. Ravi comes back and the retry sends `coat is cut` and then `coat is sewn`, so 2 are delivered.

**Why this example?** Two messages for one person show that each keeps its text and its place.

### Brute force

Create an SMS client inside the class. To test the rule about failing messages, you would have to switch off a real phone.

### Optimal

Take a `Sender` in the constructor. Let `change` and `retry` share one private method that sends a list of messages and puts the refused ones into the waiting list. `retry` first takes the old list out and starts a new one, so the order stays right and no list changes while it is walked.

```text
   OrderNotifier ----------------> «interface»
   followers, status, waiting       Sender
   follow, change                   send(to, text): boolean
   retry, waiting                     ^          ^
                                      |          |
                               FakeSender      (an SMS or mail
                               calls, off       sender, some day)
```

## Writing The Solution

Make one `OrderNotifier`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) for a change and the extra space is O(f + w).

Common mistake: Ignoring what `send` returns. With a sender that always works, nobody notices.

**Depend on what you need done, not on who does it.**
