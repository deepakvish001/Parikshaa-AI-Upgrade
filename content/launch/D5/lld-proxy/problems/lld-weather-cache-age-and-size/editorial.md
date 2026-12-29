## Problem

**Keep the answers of a slow station, within a limit on age and a limit on size, and survive its failures.**

```text
Input             Output
9                 pune:30
cache home 10 2   pune:30
temp pune 30      goa:0
ask home pune     pune goa
temp pune 33      pune goa
tick 10
ask home pune
ask home goa
cities home
log
```

pune is fetched at minute 0. At minute 10 its age is 10, still allowed, so 30 comes back although it is now 33.

## Understand The Problem

- The age counts from the fetch. The order for leaving counts from the last call.
- `down` is no weather. It must not be kept, and it must not cost another city its place.
- An answer that is too old is still worth something while the station is down.

> **Note:** This is a caching proxy. The rule for leaving is called LRU, least recently used.

## Coming Up With The Solution

### Example 1: a farmer's phone with room for one town

`maxAge` is 5 and `maxSize` 1. Nashik is fetched at minute 0. At minute 7 the station is down: Nashik gives its old answer, and Satara gives `down`, while Nashik stays. At minute 8 the station works, Satara is fetched, and Nashik leaves.

**Why this example?** It shows that only a real reply may push another city out.

### Brute force

Give each entry a counter of its last call and search for the smallest. It is right, but one more number has to be kept true in every method.

### Optimal

Let the order of the collection be the order of the last calls. A call moves its city to the end, the first one is the next to leave, and no counter is needed. The entry itself holds the answer and the minute of the fetch and never changes. `report` reads like the rule: fresh, ask, failed, make room, keep.

```text
  caller ----> «interface» Weather <-----------+
                  report(city)                 | real
                   ^          ^                |
                   |          |                |
              Station     CachedWeather -------+
        (the program's)   report, forget, cities
                              |         |
                              v         v 0..maxSize
                  «interface» Clock    kept answer
                       now()           city, word, fetched at
```

## Writing The Solution

Make one `CachedWeather`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a kept answer, O(s) when room is made and the extra space is O(s).

Common mistake: One time stamp for both jobs. If a hit sets it anew, a city asked for every minute shows the weather of the morning all day.

**Age belongs to the answer, order belongs to the asking; keep them apart.**
