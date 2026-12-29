## Problem

**Turn a stream of late pings and repeated looks into one calm price for each area.**

```text
Input
13
{"window": 30, "hold": 20, "step": 40, "cap": 250, "near": {"mela": ["ghat"], "ghat": ["mela"]}}
ping 0 0 c1 mela
ask 1 mela r1
ask 2 mela r2
ask 3 mela r2
tick 5
ask 6 mela r1
ping 7 4 c1 -
ping 8 2 c1 ghat
tick 10
ask 21 mela r1
ask 22 ghat r3
tick 40

Output
r1 100
r2 100
r2 100
tick 5 ghat=140 mela=140
r1 100
tick 10 ghat=180 mela=180
r1 180
r3 180
tick 40 ghat=215 mela=215
```

2 riders stand against 1 cab, so the target is 200, but `step` lets the price go only to 140. When the cab is busy the target is the cap, 250, and the price goes on: 180, then 215.

## Understand The Problem

- `at` is the time in the world, `now` the time at the server. The place of a cab goes by `at`.
- A rider who looks ten times is still one rider.
- Demand and supply get the same mixing, so an area with no neighbours gives the same ratio as before.

> **Note:** A cab whose newest ping is old or says "not free" counts nowhere. An older ping of the same cab must not come back in its place.

## Coming Up With The Solution

### Example 1: a wave that ends

Price 107, no riders left, target 100. The distances are 7, 3, 1 and the moves 4, 2, 1. After 3 ticks the price is 100. With rounding down it would be 3, 2, 1, 0: the price would stay at 101.

**Why this example?** Whole numbers need a rounding that arrives. Rounding up does, and `step` still holds back large jumps.

### Brute force

Keep everything and read it again at every tick. With 3000 lines and 700 ticks that is about 2 million looks for each area, and it grows all evening.

### Optimal

Keep one record a cab, one time a rider and area, and one promise a rider and area. A tick walks once over these, adds up each area, mixes own twice with neighbours once, finds the target by a whole division and moves the price. All prices use the same counts, so the order of the areas does not matter.

## Writing The Solution

Make one `Surge`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(cabs + riders + areas) per tick, O(1) per ping and ask and the extra space is O(cabs + riders).

Common mistake: Using one record for two things: the time of the last look and the time of the promise. The first must move with every look, the second must not.

**Count what is fresh, move halfway, and keep your word to whoever has seen a price.**
