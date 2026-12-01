The search calls `ok(x)` about 30 to 60 times, so `ok` must be fast. Most of the time it is a **greedy**: 1 pass from left to right with 1 simple rule, exactly the kind of algorithm from greedy-basics. The difference is that now the greedy does not answer the question "what is the best plan?". It answers "**with this fixed x, what is the fewest number of stops, tanks, vans or closings I need?**". Then `ok(x)` is just "is that number at most k?".

For the scooter with a fixed range R:

- Drive on as long as the battery allows.
- Charge only at the **last point before you would run out**, that is, when the next point is more than R km from where you last charged.
- If 1 gap alone is longer than R, no plan works.

```cpp
// fewest charging stops with range R (points sorted, p[0] = start, p.back() = town)
long long stopsNeeded(const vector<long long>& p, long long R) {
    long long stops = 0, charged = p[0];
    for (size_t i = 1; i < p.size(); i++) {
        if (p[i] - p[i - 1] > R) return LLONG_MAX;               // 1 gap too long
        if (p[i] - charged > R) { stops++; charged = p[i - 1]; }  // charge as late as possible
    }
    return stops;
}
```

```java
// fewest charging stops with range R (points sorted, p[0] = start, p[n - 1] = town)
static long stopsNeeded(long[] p, long R) {
    long stops = 0, charged = p[0];
    for (int i = 1; i < p.length; i++) {
        if (p[i] - p[i - 1] > R) return Long.MAX_VALUE;           // 1 gap too long
        if (p[i] - charged > R) { stops++; charged = p[i - 1]; }  // charge as late as possible
    }
    return stops;
}
```

**Why the greedy is right.** This is the "stays ahead" proof from greedy-basics. Take any plan that reaches town, and compare its stops with the greedy's, 1 by 1. The greedy's first stop is the farthest point you can reach on the first charge, so it is at least as far as the other plan's first stop. After that, the greedy starts its second charge at least as far along the road, so its second stop is again at least as far, and so on. The greedy is never behind, so it never needs more stops than any plan. If the greedy needs more than k, every plan does.

**What to watch in a check:**

- **Count, do not build.** The check needs only a number. It never has to store the plan, so it stays O(n) time and O(1) extra memory.
- **Sort once, outside.** If the points or houses come unsorted, sort them 1 time before the search, not inside `ok`.
- **Stop early** when the count passes k, or when a sum passes the limit. The answer is already "no", and stopping early also keeps the numbers small (more on that in the next section).

Worked example 1 runs this search on 3 roads. Next to each answer it prints `ok(R)` for 6 values around it, `F F F T T T`, and it checks the answer with a slow scan that tries R = 1, 2, 3, ... until the first that works.
