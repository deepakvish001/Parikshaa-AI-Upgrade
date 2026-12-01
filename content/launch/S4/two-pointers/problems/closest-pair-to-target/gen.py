# Args: seed n maxv t mode. Prints one test: "n T", then the n sack weights w[1..n] in
# non-decreasing order.
# Size note: the statement allows n up to 2 * 10^5 and weights up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 999 (at most
# 4 bytes per value), and the tests with weights up to 10^9 use n up to 6 * 10^4.
# t is the target; t = 0 in the args means "pick it": a random target in 2 .. 2 * maxv.
# Modes:
#   random - weights uniform in 1..maxv
#   even   - every weight even and the target made odd: every sum misses T by an odd amount, so a
#            sum T - d and a sum T + d often tie, and the smaller sum must win
#   dups   - weights from a tiny set, many equal sums, so the smaller first weight must win
#   double - 1 sack w with 2 * w = T, while no pair of 2 different sacks gets that close:
#            catches a pair that uses the same sack twice
#   equal  - every weight is maxv
#   low    - the target is 1: the answer is the 2 lightest sacks
#   high   - the target is 2 * 10^9: the answer is the 2 heaviest sacks
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv, t = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if t == 0:
    t = rng.randint(2, 2 * maxv)

if mode == "even":
    w = [2 * rng.randint(1, max(1, maxv // 2)) for _ in range(n)]
    if t % 2 == 0:
        t += 1
elif mode == "dups":
    pool = sorted(rng.sample(range(1, maxv + 1), min(maxv, 4)))
    w = [rng.choice(pool) for _ in range(n)]
elif mode == "double":
    # Weights 10 * k + 1, plus 1 middle sack 10 * k + 5, and T = 2 * (middle sack). Real sums end
    # in 2 or 6, so they miss T (ending in 0) by at least 2, but the middle sack twice hits T.
    step = 10
    base = [step * rng.randint(1, max(1, maxv // step - 1)) + 1 for _ in range(n - 1)]
    mid = step * rng.randint(1, max(1, maxv // step - 1)) + 5
    w = base + [mid]
    t = 2 * mid
elif mode == "equal":
    w = [maxv] * n
else:
    w = [rng.randint(1, maxv) for _ in range(n)]
if mode == "low":
    t = 1
elif mode == "high":
    t = 2 * 10**9
w.sort()
print(n, t)
print(" ".join(map(str, w)))
