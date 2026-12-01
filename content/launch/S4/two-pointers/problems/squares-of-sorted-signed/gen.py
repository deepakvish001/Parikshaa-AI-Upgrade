# Args: seed n maxv mode. Prints one test: "n", then n sorted changes in -maxv..maxv.
# Size note: the statement allows n up to 10^5 and |a[i]| up to 10^9. A square of 10^9 is 10^18,
# 19 digits, so 10^5 such squares would pass the 900 KB output cap. The tests with n = 10^5 use
# maxv = 99 (squares of at most 4 digits), and the tests with values up to 10^9 use n up to 3 * 10^4.
# Modes:
#   random - uniform in -maxv..maxv, then sorted
#   neg    - every change in -maxv..0
#   pos    - every change in 0..maxv
#   mirror - values come in pairs x and -x, so many squares tie
#   skew   - most changes are small negatives, a few are large positives (the 2 ends differ a lot)
#   dup    - only a handful of different values, many copies
#   big    - values near -maxv and near maxv, with a few near 0
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "neg":
    a = [rng.randint(-maxv, 0) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(0, maxv) for _ in range(n)]
elif mode == "mirror":
    half = [rng.randint(0, maxv) for _ in range((n + 1) // 2)]
    a = half + [-x for x in half[:n // 2]]
elif mode == "skew":
    k = max(1, n // 10)
    a = [rng.randint(-max(1, maxv // 5), 0) for _ in range(n - k)] + [rng.randint(maxv // 2, maxv) for _ in range(k)]
elif mode == "dup":
    vals = [rng.randint(-maxv, maxv) for _ in range(rng.randint(1, 5))]
    a = [rng.choice(vals) for _ in range(n)]
elif mode == "big":
    lo = max(0, maxv - maxv // 100)
    a = []
    for _ in range(n):
        x = rng.random()
        if x < 0.45:
            a.append(-rng.randint(lo, maxv))
        elif x < 0.9:
            a.append(rng.randint(lo, maxv))
        else:
            a.append(rng.randint(-1000, 1000))
else:
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
a.sort()
print(n)
print(" ".join(map(str, a)))
