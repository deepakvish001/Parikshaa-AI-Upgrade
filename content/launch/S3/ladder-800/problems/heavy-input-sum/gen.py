# Args: seed t mode. Prints one test: t, then for each truck a line with n and a line
# with the n crate weights (1 to 100 kg).
# Modes:
#   small - n from 1 to 8 (the brute checks it)
#   mix   - random n, about 2 * 10^5 weights in all
#   one   - n = 1 for every truck
#   max   - the 2 * 10^5 weights split evenly over the t trucks
#   heavy - every weight 100, the largest totals
# The sum of n over all trucks stays at most 2 * 10^5; the input stays under 1 MiB.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 200000
left = BUDGET
trucks = []
for k in range(t):
    rest = t - k - 1
    each = max(1, (left - rest) // (rest + 1))
    if mode == "small":
        n = rng.randint(1, 8)
    elif mode == "one":
        n = 1
    elif mode == "mix":
        n = rng.randint(1, max(1, min(2 * each, left - rest)))
    else:
        n = each
    n = max(1, min(n, left - rest))
    left -= n
    if mode == "heavy":
        trucks.append([100] * n)
    else:
        trucks.append([rng.randint(1, 100) for _ in range(n)])
lines = [str(t)]
for a in trucks:
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
