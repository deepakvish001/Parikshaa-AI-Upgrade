# Args: seed n k maxv mode. Prints one test: "n k", then the n score changes s[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |s[i]| up to 10^9, but 2 * 10^5 values of
# 12 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 99 (at most
# 4 bytes per value with the minus sign), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random   - every value uniform in -maxv..maxv
#   multiple - every value is a multiple of k (remainder 0): every pair counts
#   half     - every value has remainder k / 2 (k even): every pair counts, 2 halves make k
#   neg      - every value negative, in -maxv..-1
#   opposite - values and their negatives mixed (with k > 2 * maxv only opposite pairs count)
#   comp     - values with remainders r and k - r for a few r, plus multiples of k
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def fit(v):
    # keep a value inside -maxv..maxv, moving it by whole multiples of k when possible
    while v > maxv and v - k >= -maxv:
        v -= k
    while v < -maxv and v + k <= maxv:
        v += k
    return max(-maxv, min(maxv, v))


if mode == "multiple":
    top = maxv // k
    s = [k * rng.randint(-top, top) for _ in range(n)]
elif mode == "half":
    h = k // 2
    lo, hi = -((maxv + h) // k), (maxv - h) // k  # h + k * t stays inside -maxv..maxv
    s = [h + k * rng.randint(lo, hi) for _ in range(n)]
elif mode == "neg":
    s = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "opposite":
    base = [rng.randint(1, maxv) for _ in range(max(1, n // 8))]
    s = [rng.choice(base) * rng.choice((1, -1)) for _ in range(n)]
elif mode == "comp":
    rs = [rng.randint(1, k - 1) for _ in range(3)] if k > 1 else [0]
    s = []
    for _ in range(n):
        t = rng.random()
        if t < 0.2:
            r = 0
        else:
            r = rng.choice(rs)
            if rng.random() < 0.5:
                r = (k - r) % k
        s.append(fit(r + k * rng.randint(-2, 2) - (k if rng.random() < 0.5 else 0)))
else:
    s = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, s)))
