## Problem

**Send three kinds of messages over any channel, also over one that fails.**

```text
Input                           Output
10                              mail ravi 12 [water at six]
channel phone sms               yes
channel post mail               sms ravi [URGENT lift is s]
plain note post                 sms ravi [tuck]
urgent alarm phone 3            yes
digest news post 2              yes
send note ravi water at six     1
send alarm ravi lift is stuck   mail asha 26 [bus is late / road is open]
send news asha bus is late      yes
waiting news asha
send news asha road is open
```

The urgent text goes as sms and is cut there. The digest goes as one mail when the second text arrives.

## Understand The Problem

- Cutting into 16 characters is a rule of sms. No message knows it.
- Trying again is a rule of urgent messages. No channel knows it.
- The answer true or false is all that a message learns about the trip.

> **Note:** Messages are one family and channels the other. A field joins them, which makes this a bridge.

## Coming Up With The Solution

### Example 1: a digest of two texts over a radio that fails

The radio has made two calls. `fog` waits. `cold` makes two, so the digest gives `fog / cold`, and the third call is lost. Both stay. `sun` makes three, and `fog / cold / sun` goes through. Now 0 wait.

**Why this example?** It shows why the list may only be emptied after the answer.

### Brute force

Write `UrgentSms`, `UrgentMail`, `DigestSms` and so on. Three kinds and two channels are six classes, and the radio adds three more. A mended rule must be mended in each copy.

### Optimal

Three message classes hold a `Channel` and call `send` on it. Two channel classes hold the `Wire`. Each rule stands once. The digest keeps a map from person to texts in its own object, so two digests never mix.

```text
      «interface»                   «interface»        «interface»
        Message     --- has a -->     Channel  ------>    Wire
    send, waiting                      send               put
     ^    ^     ^                    ^   ^   ^
     |    |     |                    |   |   |
  Plain Urgent Digest             Sms  Mail  Radio (the program's)
```

## Writing The Solution

Make one `DigestMessage`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) for a send and the extra space is O(waiting texts).

Common mistake: Clearing the digest before the channel has answered, or not looking at the answer at all. With sms and mail nobody notices, because they never fail.

**Let the message decide what and when, and let the channel decide how.**
