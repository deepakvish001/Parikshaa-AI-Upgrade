# Args: seed t n mode [maxs]. Prints one test file: t circles of n players each (t * n <= 10^5),
# except mode "many", where the sizes are random in 1..n.
# Scores are in 1..maxs (default 10^5).
# Modes:
#   random - random scores
#   ties   - scores in 1..maxs with a small maxs, so many equal neighbours
#   stair  - one big score, then 1, 2, 3, ... rotated: one player leaves per round (n - 2 rounds)
#   valley - scores fall and then rise again round the circle: about n / 2 rounds
#   zigzag - low, high, low, high: many players leave in round 1
#   many   - many small circles of random sizes 1..n
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
maxs = int(args[4]) if len(args) > 4 else 10**5
rng = random.Random(seed)
tests = []
for _ in range(t):
    m = rng.randint(1, n) if mode == "many" else n
    if mode == "stair":
        s = [min(maxs, m + 1)] + [min(maxs, i) for i in range(1, m)]
        r = rng.randint(0, m - 1)
        s = s[r:] + s[:r]
    elif mode == "valley":
        half = (m + 1) // 2
        down = [min(maxs, 2 * m - 2 * i) for i in range(half)]
        up = [min(maxs, 2 * i + 1) for i in range(1, m - half + 1)]
        s = down + up
        r = rng.randint(0, m - 1)
        s = s[r:] + s[:r]
    elif mode == "zigzag":
        s = [rng.randint(1, maxs // 2) if i % 2 == 0 else rng.randint(maxs // 2 + 1, maxs) for i in range(m)]
    else:
        s = [rng.randint(1, maxs) for _ in range(m)]
    tests.append(s)
assert sum(len(s) for s in tests) <= 10**5
print(len(tests))
for s in tests:
    print(len(s))
    print(" ".join(map(str, s)))
