# Args: seed m q maxd dmode qmode. Prints one test: "m q", the m log days, then q lines "l r".
# Size note: the stated limits are m, q <= 5 * 10^4 and days up to 10^9, but a test at all 3 limits
# at once would be over the 900 KB input cap. So the largest tests (the ones that time the slow
# scan) use log days up to 10^5 (maxd), and the tests with days near 10^9 have fewer questions.
# dmode (the log days, all in 1..maxd):
#   rand    - uniform in 1..maxd
#   same    - every mistake on 1 day
#   dense   - days in a short stretch 1..max(1, m // 4), so many reviews share a day
#   top     - days in maxd - 30 .. maxd (with maxd = 10^9: reviews just above 10^9)
#   chain   - days 1, 3, 5, ...: review days of different mistakes overlap
# qmode (the questions; review days go up to maxd + 21):
#   rand    - l <= r uniform in 1..maxd + 30
#   point   - l = r, half of them on a real review day
#   onedge  - l and r are both real review days (catches > l instead of >= l)
#   wide    - long ranges: l in the first tenth, r in the last tenth
#   all     - l = 1, r = 2 * 10^9
#   gap     - short ranges, often between review days (many answers 0)
#   logday  - l = r = a log day or a small range around log days (catches counting log days)
import random
import sys

args = sys.stdin.readline().split()
seed, m, q, maxd = int(args[0]), int(args[1]), int(args[2]), int(args[3])
dmode = args[4] if len(args) > 4 else "rand"
qmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)

if dmode == "rand":
    d = [rng.randint(1, maxd) for _ in range(m)]
elif dmode == "same":
    x = rng.randint(1, maxd)
    d = [x] * m
elif dmode == "dense":
    k = max(1, min(maxd, m // 4))
    d = [rng.randint(1, k) for _ in range(m)]
elif dmode == "top":
    d = [rng.randint(max(1, maxd - 30), maxd) for _ in range(m)]
elif dmode == "chain":
    d = [min(maxd, 1 + 2 * (i % (maxd // 2 + 1))) for i in range(m)]
    rng.shuffle(d)
else:
    raise SystemExit("unknown dmode " + dmode)

hiv = maxd + 30
offs = (1, 3, 7, 21)


def review():
    return rng.choice(d) + rng.choice(offs)


def query():
    if qmode == "point":
        x = review() if rng.random() < 0.5 else rng.randint(1, hiv)
        return x, x
    if qmode == "onedge":
        a, b = review(), review()
        return min(a, b), max(a, b)
    if qmode == "wide":
        span = max(1, hiv // 10)
        return rng.randint(1, span), rng.randint(hiv - span, hiv)
    if qmode == "all":
        return 1, 2 * 10**9
    if qmode == "gap":
        l = rng.randint(1, hiv)
        return l, min(2 * 10**9, l + rng.randint(0, 2))
    if qmode == "logday":
        x = rng.choice(d)
        return x, x + (0 if rng.random() < 0.5 else rng.randint(0, 1))
    a, b = rng.randint(1, hiv), rng.randint(1, hiv)
    return min(a, b), max(a, b)


lines = [f"{m} {q}", " ".join(map(str, d))]
for _ in range(q):
    l, r = query()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
