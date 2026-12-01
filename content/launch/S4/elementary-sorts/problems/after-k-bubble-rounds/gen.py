# Args: seed n k maxv mode. Prints one test: "n k", then the n sack weights a[1..n].
# k = -1 in the args means k = n.
# Modes:
#   random   - every weight uniform in 1..maxv
#   reversed - distinct weights in decreasing order (needs n - 1 passes to sort)
#   sorted   - already non-decreasing (no pass swaps anything)
#   few      - weights from only 3 values, many repeats
#   smallend - large weights first, then the smallest weights at the end: each small weight
#              moves only 1 place to the left per pass, so k passes leave them in the middle
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if k < 0:
    k = n

if mode == "reversed":
    a = sorted(rng.sample(range(1, maxv + 1), n), reverse=True)
elif mode == "sorted":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "few":
    vals = rng.sample(range(1, maxv + 1), 3)
    a = [rng.choice(vals) for _ in range(n)]
elif mode == "smallend":
    tail = max(1, n // 4)
    a = [rng.randint(maxv // 2 + 1, maxv) for _ in range(n - tail)]
    a += [rng.randint(1, maxv // 2) for _ in range(tail)]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
