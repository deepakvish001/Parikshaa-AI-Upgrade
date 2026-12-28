## Problem

**Find the fewest visitors for which a real change is caught often enough, and turn them into days.**

```text
Input                       Output
1                           3841 3841 8
0.1 0.2 0.5 0.05 0.8 1000
```

With an even split $a = 0.6258$ and $b = 0.6255$. Then $\sqrt{N} = (1.96 \cdot 0.6258 + 0.8416 \cdot 0.6255) / 0.02 = 87.65$, so N is about 7681.7.

## Understand The Problem

- `lift` is relative: 0.2 on a rate of 0.1 gives 0.12.
- `alpha` is shared by both sides, `power` looks at one side.
- Round the two groups up on their own, then the days.

> **Note:** An uneven split costs visitors. The small group is the noisy one, and extra people in the large group hardly help.

## Coming Up With The Solution

### Example 1: a change from 0.5 to 0.6

Even split, alpha 0.05, power 0.5. The power point is 0, so only the limit counts: $a = \sqrt{0.55 \cdot 0.45 \cdot 4} = 0.995$ and $\sqrt{N} = 1.96 \cdot 0.995 / 0.1 = 19.5$. N is 380.3, so 191 people on each page.

**Why this example?** With power one half the limit sits on the real gap itself, which is easy to picture.

### Brute force

Write the chance to pass the limit for a given N and halve an interval until N is found. It works, with about 200 steps a trial.

### Optimal

Write $s_0 = a/\sqrt{N}$ and $s_1 = b/\sqrt{N}$. The limit is $z_{1-\alpha/2}\, s_0$ away from 0. To be passed with chance `power` it must lie $z_{power} \cdot s_1$ before the real gap. So $|q-p| = (z_{1-\alpha/2}\, a + z_{power}\, b)/\sqrt{N}$, and N follows.

## Writing The Solution

Read the input, call `trial_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) and the extra space is O(1).

Common mistake: Taking the formula for two equal groups and splitting its total by w. With a share of 0.1 the trial would be almost three times too short.

**Two distances must fill the gap; root N is what shrinks them.**
