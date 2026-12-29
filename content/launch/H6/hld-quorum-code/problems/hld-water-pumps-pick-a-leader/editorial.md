## Problem

**Let controllers that hear each other only now and then agree on a leader, at most 1 for each term.**

```text
Input    Output
8        wake | 0 candidate term 1 | to 1: ask 1 | to 2: ask 1
3        ask 1 from 0 | 1 follower term 1 | to 0: vote 1 yes
wake 0   vote 1 yes from 1 | 0 leader term 1 | to 1: lead 1 | to 2: lead 1
give 0   ask 1 from 0 | 2 follower term 1 | to 0: vote 1 yes
give 1   lead 1 from 0 | 1 follower term 1 | to 0: heard 1
give 0   wake | 1 candidate term 2 | to 0: ask 2 | to 2: ask 2
give 0   vote 1 yes from 2 | 0 leader term 1
wake 1
give 1
```

Controller 0 votes for itself and gets the vote of controller 1: that is 2 of 3. The third vote comes when it already leads.

## Understand The Problem

- A term is a number for one try. A larger one always wins over a smaller one.
- A controller gives 1 vote for each term. Two majorities of the same group share a member, so one term cannot have 2 leaders.
- 2 controllers may call themselves leader for a while, but in different terms.

> **Note:** Often nobody wins: 2 candidates split the votes. Then somebody wakes again and starts a larger term.

## Coming Up With The Solution

### Example 1: a crash between 2 candidates

Of 3 controllers, 0 and 2 both ask in term 4. Controller 1 votes for 0, then crashes. Back again, it reads from the disk: term 4, voted for 0. The question of 2 arrives, and the answer is no. Only 0 can win term 4.

**Why this example?** Had controller 1 forgotten its vote, 2 would also have 2 votes of 3, and both pumps would run.

### Brute force

Keep all events of each controller and work out its term, vote and state from them. It is right, but each message costs a walk over the whole past.

### Optimal

Put the rule for a larger term first, for every kind of message: new term, no vote, follower. After it, each kind needs only a line or two. `term` and `voted` are on the disk, the set of voters in memory, since a crashed candidate starts again anyway.

## Writing The Solution

Make one `Controller`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per call and the extra space is O(n) per controller.

Common mistake: Counting votes instead of voters, or votes of an older term. Both work as long as the network is kind, and make a leader without a majority when it is not.

**One vote for each term, written down before it is given, is what keeps 2 leaders apart.**
