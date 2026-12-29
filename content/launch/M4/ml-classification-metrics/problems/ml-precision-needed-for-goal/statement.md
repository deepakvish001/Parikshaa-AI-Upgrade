For a fixed recall, find the precision that makes F-beta equal to the target.

Precision $P$ and recall $R$ are from 0 to 1. With $\beta$ (above 1 favours recall, below 1 precision):

$$F_\beta = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

Given a target $T$, solve for $P$ on paper first.

**Write `precision_needed(recall, beta, target)`.** All three are 1-D float arrays of one length; each place is a question.

**Return a float array with the needed $P$ for each.** If no $P$ above 0 and up to 1 reaches $T$, return `-1`. $P = 1$ is allowed; treat a result up to `1 + 1e-9` as reachable and return 1. Do not change the inputs.

The surrounding program reads the cases and prints the results.
