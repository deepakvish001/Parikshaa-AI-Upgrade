# Args: seed n q R mode. Prints one test: "n q", then n stop positions (strictly increasing), then q points p.
# Size note: the statement allows n and q up to 10^5 and positions up to 10^9 in size. One test with
# 2 * 10^5 numbers of 11 bytes would pass the 900 KB test cap, so no single test reaches every limit:
# the test with n = 10^5 uses R = 10^5 and q = 2 * 10^4, the test with q = 10^5 uses n = 2 * 10^4
# and R = 10^4, and the tests with positions near 10^9 use n, q up to 3 * 10^4.
# Stops are distinct values in -R..R (R >= n so that n distinct values exist), points p in -R-R/4..R+R/4,
# both clipped to -10^9..10^9.
# Modes:
#   random  - random distinct stops, random points
#   ties    - stops on even positions only, every point odd and between 2 stops: many exact ties
#   exact   - every point is a stop
#   outside - every point is left of the first stop or right of the last stop
#   gaps    - stops in a few tight clusters with big empty gaps between them
#   ends    - stops include -10^9 and 10^9, points near both ends and near 0
import random
import sys

LIM = 10**9
args = sys.stdin.readline().split()
seed, n, q, R = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def clip(v):
    return max(-LIM, min(LIM, v))


def distinct(count, lo, hi):
    if hi - lo + 1 <= 3 * count:
        vals = rng.sample(range(lo, hi + 1), count)
    else:
        s = set()
        while len(s) < count:
            s.add(rng.randint(lo, hi))
        vals = list(s)
    return sorted(vals)


if mode == "ties":
    half = max(R // 2, n)
    a = [2 * v for v in distinct(n, -half, half)]
    a = [clip(v) for v in a]
    ps = []
    for _ in range(q):
        if n >= 2:
            i = rng.randrange(n - 1)
            if (a[i] + a[i + 1]) % 2 == 0 and rng.random() < 0.8:
                ps.append((a[i] + a[i + 1]) // 2)
                continue
        ps.append(clip(rng.randint(-2 * half, 2 * half)))
elif mode == "gaps":
    a = set()
    centers = [rng.randint(-R, R) for _ in range(rng.randint(2, 5))]
    width = max(1, n // len(centers))
    while len(a) < n:
        c = rng.choice(centers)
        a.add(clip(c + rng.randint(-width, width)))
    a = sorted(a)
    ps = [clip(rng.randint(-R - R // 4, R + R // 4)) for _ in range(q)]
elif mode == "ends":
    inner = distinct(max(0, n - 2), -R, R) if n > 2 else []
    a = sorted(set([-LIM] + [v for v in inner if -LIM < v < LIM] + ([LIM] if n >= 2 else [])))
    while len(a) < n:
        a = sorted(set(a + [rng.randint(-LIM + 1, LIM - 1)]))
    pool = [-LIM, -LIM + 1, LIM, LIM - 1, 0, 1, -1]
    ps = [rng.choice(pool) if rng.random() < 0.5 else rng.randint(-LIM, LIM) for _ in range(q)]
else:
    a = [clip(v) for v in distinct(n, -R, R)]
    if mode == "exact":
        ps = [rng.choice(a) for _ in range(q)]
    elif mode == "outside":
        ps = []
        for _ in range(q):
            if rng.random() < 0.5:
                ps.append(clip(a[0] - rng.randint(1, R // 4 + 1)))
            else:
                ps.append(clip(a[-1] + rng.randint(1, R // 4 + 1)))
    else:
        ps = [clip(rng.randint(-R - R // 4, R + R // 4)) for _ in range(q)]

print(len(a), q)
print(" ".join(map(str, a)))
print(" ".join(map(str, ps)))
