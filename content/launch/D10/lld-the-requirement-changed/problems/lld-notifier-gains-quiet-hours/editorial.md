## Problem

**Let messages wait, without the notifier knowing why they wait.**

```text
Input                         Output
9                             yes
follow asha mess              yes
follow ravi mess              asha:dinner ravi:dinner
quiet asha 1320 420           ravi:leftovers
publish 1300 mess dinner      ravi:lights
publish 1330 mess leftovers   2
publish 1400 mess lights      -
waiting asha                  asha:leftovers,lights
tick 1859
tick 1860
```

`asha` is quiet from 1320, so two texts wait and leave together at 1860. `ravi` has no rule, so his release minute is always the minute of publishing.

## Understand The Problem

- Sending at once is only the case where the release minute is `now`.
- Each rule moves a minute forward or leaves it. That is why many rules can follow each other.
- Only `tick` calls the sender, so one place decides what goes together.

> **Note:** The hard part of a new requirement is to find the one question all its cases answer.

## Coming Up With The Solution

### Example 1: a shop that writes to its customers

Quiet from 600 to 700, then a digest at 650. A text at 610 moves to 700, and the digest moves it to 650 of the next day, which is 2090. With the digest first, 610 becomes 650 and then 700.

**Why this example?** The two answers differ, so the order of the rules is a part of the contract.

### Brute force

Add fields and `if` lines for quiet hours and digest to `publish`, then again to a method for the morning. Each new rule doubles the cases, and `EverySlot` is not among them.

### Optimal

Each rule is a class with `releaseAt`. `publish` stores the text with its minute, `tick` sends what is due. An urgent text just gets `now`, so it needs no path of its own.

```text
 «interface» Sender <----- Notifier ---------> Person (one a user)
   send(user, texts)       follow, unfollow    topics
                           addRule, publish    rules  0..*
                           tick, waiting       waiting (minute, text)
                                                  |
                    «interface» Rule <------------+
                       releaseAt(now)
                       ^      ^     ^
              QuietHours DailyDigest EverySlot (the program's)
```

## Writing The Solution

Make one `Notifier`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(u · r + m) for a publish and the extra space is O(u + m).

Common mistake: Asking the rules again at every tick. A digest for 500 is then missed when ticks come at 499 and 501. Fix the minute once, when the message is published.

**Turn "when should this go?" into a number, and store the number.**
