## Problem

**Let one lobby run a game for guests who know nothing of each other.**

```text
Input            Output
12               sat
lobby den 3 10   sat
guest asha den   ready
guest ravi den   started
sit asha         not-your-turn
sit ravi         played
ready ravi       asha:6 ravi:0 | ravi
ready asha       won
play ravi 4      joined:ravi start turn won:ravi
play asha 6
table den
play ravi 10
news asha
```

asha sits first, so she begins. ravi is refused once, then his 10 points reach the target and both hear who won.

## Understand The Problem

- Every rule about more than one guest belongs to the lobby. A guest only asks and listens.
- An answer goes to the one who asked, news goes to those who sit there.
- `tell` may run a robot's whole move before it returns.

> **Note:** This is a mediator with a state of its own: open or playing. Here an empty turn means open, so the two can never disagree.

## Coming Up With The Solution

### Example 1: three friends and a robot

a, b, c and a robot play, and b has the turn. a leaves: with a seat number the turn would now point to c, but the lobby has noted b. b leaves: c gets the turn. c leaves: only the robot is left, so it wins and is not asked to play.

**Why this example?** Three people leave, and each time another rule decides.

### Brute force

Let the players hold each other and pass the turn themselves. Whoever leaves must be cut out of all lists, and if he had the turn, nobody has it now.

### Optimal

Four private helpers carry the rules: start if all are ready, end the game, find the next seat, give the turn. `ready` and `leave` share the start, `play` and `leave` share the end. In `leave`, find the next seat while the leaver still sits, then remove him, tell the others and look at the three cases.

```text
   «interface»                          «interface»
      Table  <------- asks ---------      Guest
  sit, ready, play, leave               name, tell
      ^                                  ^     ^
      |                                  |     |
    Lobby ---- tell(news) ---------->  Player  Robot (the program's)
  seated, turn, score                  news
      |
      +--- 0..6 Guest, in order of seats
      +--- who is ready, scores, whose turn
```

## Writing The Solution

Make one `Lobby`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a command and the extra space is O(n).

Common mistake: Telling `turn` before the turn is written down, or doing more work after it. A robot plays inside that call. It is refused, or your later lines overwrite what it has done.

**Put every rule between players into the lobby, finish the state, and tell the next one last.**
