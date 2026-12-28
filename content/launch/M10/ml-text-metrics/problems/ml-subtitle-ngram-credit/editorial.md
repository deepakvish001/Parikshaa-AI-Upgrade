## Problem

**Score the subtitles of a whole film by the runs of words they share with people's versions, with a penalty for being too short.**

```text
Input                      Output
1                          0.833333 0.750000 0.846482 0.669203
2 2
2
4 my my boat sings
3 my boat sings
5 the boat of mine sings
1
2 row home
4 we row home now
```

The shares are 5/6 and 3/4, and the candidates have 6 words against 7. So the score is 0.846482 times the root of 5/6 times 3/4, which is 0.669203.

## Understand The Problem

- The credit of a run is limited by one reference, the best one for that run.
- Credits and totals are added over all lines before any division.
- The length penalty looks at the whole film too, not at each line.

> **Note:** The score is zero as soon as one run length has no match, so it says little about a single short line. That is why it is meant for a whole set.

## Coming Up With The Solution

### Example 1: a cradle song

Candidate `sleep sleep baby`, reference `sleep baby sleep now`, top 2. Single words: 3 of 3. Pairs: `sleep sleep` earns 0, `sleep baby` earns 1, so 1/2. Length: exp(1 - 4/3) = 0.717. Score: 0.717 times the root of 0.5, about 0.507.

**Why this example?** All words are right, so only the pairs and the length can show what is wrong.

### Brute force

Count each run by walking through all texts again. With 20,000 words in one line that is hundreds of millions of comparisons.

### Optimal

One dictionary per text counts all its runs in one pass. Join the references with the larger count, take the smaller of that and the candidate's count, and add. The four kinds of sums (credits, totals, c and r) are all that the film needs.

## Writing The Solution

Read the input, call `subtitle_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(top · total words) and the extra space is O(top · words of a line).

Common mistake: Working out a score for each line and taking the mean. Many short lines have no long run at all and would be zero.

**Limit the credit, add over the whole set, and only then divide.**
