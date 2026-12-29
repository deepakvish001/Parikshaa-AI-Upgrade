## Problem

**Give platforms to trains through delays and cancels, and speak only when the station is in order.**

```text
Input                   Output
10                      yes
station 5               yes
platform p1 12          hall: mail platform p1
platform p2 20          p1
speaker hall            hall: local platform p2
plan mail 10 100 110    p2
plan local 8 112 120    hall: goods waits
plan goods 18 100 118   wait
cancel local            hall: local cancelled
board p2                hall: goods platform p2
where goods             yes
                        goods:100-118
                        p2
```

`mail` takes `p1`, `local` is too close behind it and takes `p2`, and `goods` waits. The cancel opens `p2`, and `goods` gets it in the same call.

## Understand The Problem

- A conflict is one test on two stays, with the gap on both sides.
- A new platform, a delay and a cancel can all help a waiting train.
- Listeners may ask back, so they must find a finished state.

> **Note:** Ask in the round whether a late train may keep its platform. Passengers care, and it changes the order of the search.

## Coming Up With The Solution

### Example 1: two trains and one platform

The gap is 3. `x` stays from 10 to 20 and `y` asks for 22 to 30, so `y` waits. Now `x` is 15 late and stays from 25 to 35. It conflicts with nobody and keeps its place; `y` still waits, because 22 to 30 meets it.

**Why this example?** A delay moves one train but may or may not help another, so the line must be tried, not guessed.

### Brute force

Search, seat and speak inside each of `plan`, `delay` and `cancel`. The same rules stand three times, and soon one copy misses the gap or the line.

### Optimal

`Train` holds its times and its platform, so the board is worked out from the trains. `seat` places one train, `settle` goes through the line, `speak` empties the list of texts. Each public method is a short row of these three.

```text
                                 «interface»
  Station ---------- 0..* -------> Listener
   | addPlatform, addListener     hear(train, text)
   | plan, delay, cancel            ^        ^
   | platformOf, board              |        |
   | conflicts                   Speaker   Screen ---> Station
   |                             (the program's)     platformOf
   |---- 0..* ---> Platform   name, coaches
   |---- 0..* ---> Train      times, coaches, platform
   |---- waiting line, in order ---> Train
```

## Writing The Solution

Make one `Station`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w · p · t) for a call and the extra space is O(p + t).

Common mistake: Calling `hear` in the middle of a delay. A speaker looks right, but a screen that asks `platformOf` shows the platform the train is about to lose.

**Make all changes first, then tell the world once.**
