# Args: seed n q vmode rmode qmode. Prints one test: "n q", the n chain weights in the order of the stand,
# then the q asked weights, 1 per line.
# Size note: the stated limits are n <= 10^5, q <= 10^5 and weights up to 10^9, but 2 * 10^5 numbers of 10 digits
# are 2.2 MB, far over the 900 KB input cap, and each answer line holds 2 numbers. So the tests with n or q near
# the limit use short numbers: 5-digit weights (vmode five) or 6-digit weights (vmode short). The tests with
# 10-digit weights stop at about 3 * 10^4 numbers in all.
# vmode (the sorted, distinct weights before the stand is turned):
#   big    - distinct random numbers in 1..10^9
#   short  - distinct random numbers in 1..999999
#   five   - distinct 5-digit numbers in 10000..99999
#   step   - 10, 20, 30, ...: every asked odd number falls between 2 weights
#   top    - distinct numbers near 10^9 (the largest values)
#   low    - distinct numbers from 1 (the smallest values)
# rmode (where the stand stopped):
#   rand   - a random turn 0..n-1
#   none   - no turn at all (the list is sorted)
#   one    - turned by 1: the heaviest chain comes first
#   last   - turned by n - 1: the lightest chain comes last
#   mid    - turned near the middle
# qmode (the asked weights):
#   mix    - a third on the list, a third between weights, a third anywhere in 1..10^9
#   hit    - only weights on the list
#   miss   - only weights not on the list, between, below and above
#   edge   - the first, last, lightest and heaviest weights of the list, and their neighbours
#   gap    - weights strictly between the 2 runs (between the heaviest of the light run and the lightest of the
#            heavy run, when there is room), and just around them
#   out    - below the lightest or above the heaviest weight (one side of the answer is -1)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "big"
rmode = args[4] if len(args) > 4 else "rand"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)
V = 10**9

if vmode == "big":
    s = sorted(rng.sample(range(1, V + 1), n))
elif vmode == "short":
    s = sorted(rng.sample(range(1, 1000000), n))
elif vmode == "five":
    s = sorted(rng.sample(range(10000, 100000), n))
elif vmode == "step":
    s = [10 * (i + 1) for i in range(n)]
elif vmode == "top":
    s = sorted(rng.sample(range(V - 3 * n - 10, V + 1), n))
elif vmode == "low":
    s = sorted(rng.sample(range(1, 3 * n + 10), n))
else:
    raise SystemExit("unknown vmode " + vmode)

if rmode == "rand":
    k = rng.randint(0, n - 1)
elif rmode == "none":
    k = 0
elif rmode == "one":
    k = 1 % n
elif rmode == "last":
    k = (n - 1) % n
elif rmode == "mid":
    k = n // 2
else:
    raise SystemExit("unknown rmode " + rmode)
# turned right by k: the k heaviest chains come first
a = s[n - k:] + s[:n - k]
lo_v, hi_v = s[0], s[-1]
present = set(s)


def missing_near(v):
    for d in (1, -1, 2, -2, 3, -3):
        w = v + d
        if 1 <= w <= V and w not in present:
            return w
    return rng.randint(1, V)


def ask():
    if qmode == "hit":
        return rng.choice(s)
    if qmode == "miss":
        r = rng.random()
        if r < 0.1 and lo_v > 1:
            return rng.randint(1, lo_v - 1)
        if r < 0.2 and hi_v < V:
            return rng.randint(hi_v + 1, V)
        return missing_near(rng.choice(s))
    if qmode == "edge":
        base = rng.choice([a[0], a[-1], lo_v, hi_v, a[k - 1] if k > 0 else a[0], a[k]])
        w = base + rng.randint(-1, 1)
        return min(V, max(1, w))
    if qmode == "gap":
        # the light run is s[0..n-k-1] (at a[k..n-1]), the heavy run is s[n-k..n-1] (at a[0..k-1])
        if 0 < k < n:
            left, right = s[n - k - 1], s[n - k]
            return rng.randint(max(1, left - 1), min(V, right + 1))
        return rng.choice([lo_v - 1 if lo_v > 1 else lo_v, hi_v + 1 if hi_v < V else hi_v, rng.choice(s)])
    if qmode == "out":
        if rng.random() < 0.5 and lo_v > 1:
            return rng.randint(1, lo_v - 1)
        if hi_v < V:
            return rng.randint(hi_v + 1, min(V, hi_v + 10**6))
        return rng.randint(1, V)
    # mix
    r = rng.random()
    if r < 1 / 3:
        return rng.choice(s)
    if r < 2 / 3:
        return missing_near(rng.choice(s))
    if vmode in ("five", "short", "step", "low"):
        return rng.randint(1, max(10, 2 * hi_v))
    return rng.randint(1, V)


lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    lines.append(str(ask()))
sys.stdout.write("\n".join(lines) + "\n")
