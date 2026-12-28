## Problem

**Forecast the next 14 days of a stall from its history, with a mean error of at most 6 percent of what is sold.**

```text
Input                                                                                                             Output
1                                                                                                                 152.897 146.397 167.147 181.370 99.147 89.147 178.897 137.055 130.555 151.305 165.529 83.305 73.305 163.055
1 1 28
214 211 232 243 163 152 245 200 194 214 223 146 137 226 185 178 198 213 130 122 210 171 161 183 199 116 104 193
```

The weekly pattern and the trend of four calm weeks carry straight on into the next two.

## Understand The Problem

- The history has unmarked days with huge sales or none.
- The 14 days to come are ordinary ones.
- Position in the week matters, not the name of the day: day `i` and day `i + 7` are alike.

> **Note:** About 8 to 13 days in 100 are wild. One or two in the last week are enough to ruin a copied week.

## Coming Up With The Solution

### Example 1: one weekday over five weeks

Sales on five Mondays are 50, 52, 300, 56, 58. The mean is 103.2. The slopes a week over all ten pairs, sorted, have middle values 2 and 2, so the trend is 2 a week. Taking it off gives 50, 50, 296, 50, 50, with median 50. The next Monday is 50 + 5 · 2 = 60.

**Why this example?** One festival moves the mean to 103.2 but does not touch either median.

### Brute force

The median of slopes and the weekday medians alone already clear the bar, with a plain double loop over days.

### Optimal

Compare only days a whole number of weeks apart, so the weekly pattern drops out of every difference. The median slope survives as long as fewer than about 29 percent of the days are wild. Remove the trend, take each weekday's median, and look at the distances from this line. Days further than six times the median distance are left out, and least squares on the calm days gives a slightly smoother line.

## Writing The Solution

Read the input, call `next_fortnight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: Fitting first and removing outliers from that fit. The wild days have already bent the line and stretched the spread, so many of them look normal.

**Find the ordinary days with medians first, and only then use means.**
