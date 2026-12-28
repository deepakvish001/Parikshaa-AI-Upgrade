## Problem

**Find the shares of the kinds in a new season without labels, and name every new can with them.**

```text
Input              Output
1 60 20            0.479534 0.520466
11 1 2 2 30 10     2 2 1 2 2 1 1 1 2 1
75.181 441.401 1
73.610 426.524 2
76.068 435.235 1
74.626 436.187 2
77.859 423.366 1
74.583 459.458 2
77.034 417.012 1
73.906 454.441 2
77.362 414.042 1
72.496 441.743 2
78.556 398.957 1
72.836 432.588 2
76.156 436.257 1
72.680 431.816 2
76.194 420.092 1
70.000 430.565 2
77.240 428.499 1
76.423 404.221 1
77.311 429.994 1
77.654 427.999 1
77.952 437.203 1
72.516 440.224 2
77.901 421.156 1
74.705 456.283 2
77.990 427.559 1
74.836 459.084 2
78.794 400.602 1
74.149 443.722 2
77.209 429.849 1
74.267 418.711 2
72.091 432.623
72.672 453.261
78.770 416.245
74.423 425.930
74.597 446.558
76.654 423.022
75.856 420.497
77.236 454.017
73.711 430.372
76.491 415.018
```

The two kinds overlap little in this small case, so most cans are clear and the shares follow from them.

## Understand The Problem

- What stays the same is how a kind looks; what changes is how often it comes.
- Both answers are judged: the kinds of the cans and the shares.
- The shares are the ones among the new cans themselves.

> **Note:** Counting your own answers does not give the shares. If one kind is common, its cans at the edge spill over to the rare kinds and make them look larger.

## Coming Up With The Solution

### Example 1: three kinds of readings

Two kinds and three possible readings: low, middle, high. Cow gives them with chances 0.5, 0.5, 0, buffalo with 0, 0.5, 0.5. Ten new cans show 1 low, 5 middle, 4 high. Start with shares 0.5 and 0.5: every middle can is half and half, so buffalo gets 4 + 2.5 = 6.5 cans, a share of 0.65. Next a middle can is 0.65 buffalo: 4 + 3.25 = 7.25, so 0.725. The steps settle at 0.8, where 4 + 5 times 0.8 is 8 cans.

**Why this example?** The clear cans decide the shares, and the shares then decide the doubtful cans.

### Brute force

Do the same with plain loops, writing each kind as a chain of one-dimensional bells. It is right and only slow for many cans.

### Optimal

From the old cans fit a mean and a covariance for each kind; a kind with few cans borrows a little of the common scatter so that its covariance stays safe. The new cans' densities under each kind are computed once, in logs. Then repeat two lines: multiply by the shares and normalise, and take the mean. Each round raises the likelihood of the new cans, and a kind that is missing sinks towards 0. An exact inversion of the confusion table of a good classifier gives usable shares too.

## Writing The Solution

Read the input, call `read_new_season`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) k d^2 + m k r) for r rounds and the extra space is O(m k).

Common mistake: One update and stop. After one round the shares are still a mixture of summer and winter.

**Learn how things look from the old data, and how often they come from the new data.**
