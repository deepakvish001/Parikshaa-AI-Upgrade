## Problem

**Add at most k posts, outside the rocky stretches, so that the largest gap is as small as possible.**

```text
Input   Output
2 1 1   6
0 10
4 7
```

Mark 5 is inside the rock, so a gap of 5 cannot be reached with one post. A post at 4 gives gaps 4 and 6.

## Understand The Problem

- Old posts stay where they are.
- The edges of a stretch are legal marks.
- The `k` posts are shared by all gaps.

> **Note:** If a widest gap `D` can be reached, so can every larger one.

## Coming Up With The Solution

### Example 1: one stretch, gap of 4

Posts at 0 and 11, rock from 3 to 9, D = 4. From 0 the jump to 4 is rock, so the post goes at 3. From 3 the jump to 7 is rock too, and stepping back to 3 makes no progress. So D = 4 fails however many posts there are.

**Why this example?** It shows that extra posts cannot cross a stretch longer than D.

### Brute force

Try every D from 1 and, for each, find the fewest posts metre by metre. With positions up to a billion this is hopeless.

### Optimal

Binary search D between 1 and the largest old gap. For one D, walk right and always place the next post at the farthest legal mark within D: a post further right never needs more posts later. If `cur + D` is inside a stretch, that mark is the left edge of the stretch. Keep a pointer on the stretches, count posts, and stop at k + 1.

## Writing The Solution

Read the input, call `smallestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:railing-posts-around-the-rock-run]]

The time complexity is O((n + z + k) · log V), V is the largest position and the extra space is O(n + z).

Common mistake: dividing each gap by D and forgetting the rock.

**Binary search the answer, then place as far as the ground allows.**
