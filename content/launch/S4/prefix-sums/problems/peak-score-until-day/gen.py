# Args: seed n q mode maxv. Prints one test: "n q", the n daily points, then q days r, 1 per line.
# Size note: the stated limits (n up to 2 * 10^5, |a[i]| up to 10^9) cannot all be reached in one
# test under the 900 KB cap (2 * 10^5 values of 12 bytes is 2.4 MB). So the tests with n = 2 * 10^5
# use |a[i]| <= 9, and the tests with values near 10^9 use n, q <= 4 * 10^4.
# Modes:
#   random - a[i] in -maxv..maxv, r anywhere
#   neg    - every a[i] negative: the running total only falls, the best stays at day 1
#   pos    - every a[i] in 0..maxv: the running total never falls
#   hill   - gains first, then losses: the best stops growing in the middle
#   valley - losses first, then gains: the best is negative for a long time, then rises
#   big    - a[i] near 10^9, mostly gains: totals pass 2^31
#   late   - like random, but every r is in the last 1000 days (the most work for a rescan)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
maxv = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)

if mode == "neg":
    a = [-rng.randint(1, maxv) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(0, maxv) for _ in range(n)]
elif mode == "hill":
    m = rng.randint(1, n)
    a = [rng.randint(0, maxv) if i < m else -rng.randint(0, maxv) for i in range(n)]
elif mode == "valley":
    m = rng.randint(1, n)
    a = [-rng.randint(0, maxv) if i < m else rng.randint(0, maxv) for i in range(n)]
elif mode == "big":
    a = [rng.randint(10**9 - 1000, 10**9) if rng.random() < 0.8 else -rng.randint(10**9 - 1000, 10**9) for _ in range(n)]
else:
    a = [rng.randint(-maxv, maxv) for _ in range(n)]

if mode == "late":
    rs = [rng.randint(max(1, n - 999), n) for _ in range(q)]
else:
    rs = [rng.randint(1, n) for _ in range(q)]
print(f"{n} {q}\n{' '.join(map(str, a))}\n" + "\n".join(map(str, rs)))
