Swap two rungs and the answers change. This ladder looks reasonable and is wrong:

```text
if (marks >= 50)      → C
else if (marks >= 75) → B      (never reached)
else if (marks >= 90) → A      (never reached)
```

For 95, the first rung `>= 50` is already true, so it prints `C`. The rungs for B and A can never run. **With "at least" rules, start from the highest threshold and go down.** (With "at most" rules, like the bill slabs in Example 5, start from the lowest.)

Two checks for any ladder:

1. **Every value lands somewhere:** test one value inside each band.
2. **The edges land in the right band:** test each threshold exactly (90, 75, 50) and one below it (89, 74, 49).
