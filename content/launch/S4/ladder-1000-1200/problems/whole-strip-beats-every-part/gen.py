# Args: seed t n maxv mode. Prints one test: t, then t strips.
# Size note: the statement allows the sum of n up to 2 * 10^5 with profits up to 10^9 in size, but
# 2 * 10^5 values of 11 bytes would pass the 900 KB test cap. So the tests with 2 * 10^5 plots use
# maxv = 99 for the inner plots (the 2 end plots of a YES strip can still be up to about 10^9),
# and the tests with every value near 10^9 use up to 6 * 10^4 plots.
# The t strips share the budget of 2 * 10^5 plots; every strip has n >= 2.
# modes:
#   random - every profit uniform in -maxv..maxv
#   pos    - every profit in 1..maxv (always YES)
#   yes    - inner profits in -maxv..maxv, the 2 end plots chosen so the answer is YES
#   tie    - a YES strip with x, -x put in front: the strip without the first 2 plots ties the whole
#   badend - a YES strip with y, -y put at the end: a block ending at the last plot is <= 0
#   mid    - negative ends around a big middle: the best block is inside (NO)
#   zeroend - a YES strip with a 0 plot added at one end: the strip without it ties the whole (NO)
#   max    - every profit is maxv (YES: n plots beat n - 1 plots)
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, maxv = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
CAP = 10**9


def yes_strip(k):
    # Inner part r[0..k-3]: keep its running sum inside [-L, L], then pick the 2 ends.
    L = min(4 * 10**8, maxv * k)
    r, s = [], 0
    for _ in range(max(0, k - 2)):
        x = rng.randint(-maxv, maxv)
        if abs(s + x) > L:
            x = -x if abs(s - x) <= L else 0
        r.append(x)
        s += x
    pre, mn = 0, 0
    for x in r:
        pre += x
        mn = min(mn, pre)
    suf, mn2 = 0, 0
    for x in reversed(r):
        suf += x
        mn2 = min(mn2, suf)
    first = min(CAP, -mn + 1 + rng.randint(0, maxv))
    last = min(CAP, -mn2 + 1 + rng.randint(0, maxv))
    return [first] + r + [last]


budget = 200000
lines = [str(t)]
for case in range(t):
    rest = t - case - 1
    k = max(2, min(n, budget - 2 * rest))
    budget -= k
    if mode == "pos":
        a = [rng.randint(1, maxv) for _ in range(k)]
    elif mode == "max":
        a = [maxv] * k
    elif mode == "yes":
        a = yes_strip(k)
    elif mode == "tie" and k >= 4:
        b = yes_strip(k - 2)
        x = rng.randint(1, max(1, min(maxv, sum(b))))
        a = [x, -x] + b
    elif mode == "zeroend" and k >= 3:
        b = yes_strip(k - 1)
        a = [0] + b if rng.random() < 0.5 else b + [0]
    elif mode == "badend" and k >= 4:
        b = yes_strip(k - 2)
        y = rng.randint(1, maxv)
        a = b + [y, -y]
    elif mode == "mid" and k >= 3:
        a = [rng.randint(-maxv, -1) for _ in range(k)]
        c = rng.randrange(1, k - 1)
        a[c] = maxv
    else:
        a = [rng.randint(-maxv, maxv) for _ in range(k)]
    lines.append(str(k))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
