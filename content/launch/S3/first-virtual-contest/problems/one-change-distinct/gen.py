# Args: seed t mode. Prints one test: t, then for each tray a line "n m" and a line
# with the n design numbers.
# Every test file stays under 1 MiB: with many numbers, the numbers are kept short
# (m can still be up to 10^9; only the designs on the trays are small).
# Modes:
#   small    - n from 1 to 8, m from 1 to 8 (the brute checks it)
#   mix      - about 2 * 10^5 bangles in all, split over t trays; each tray is one of
#              the kinds below, chosen at random
#   allused  - m < n and every design from 1 to m is on the tray (answer m)
#   distinct - all n designs different and m > n (answer n)
#   repeat   - many repeats and m = 10^9 (answer d + 1)
#   full     - all n designs different and m = n (answer n)
#   one      - every tray has n = 1
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BIG = 10 ** 9
LIMIT = 1000000  # bytes for all the numbers of the file


def make(kind, n, vmax):
    if kind == "one":
        m = rng.choice([1, 2, BIG, rng.randint(1, BIG)])
        return m, [rng.randint(1, min(m, vmax))]
    if kind == "allused":
        if n < 2:
            return 1, [1] * n
        m = rng.randint(1, n - 1) if rng.random() < 0.5 else max(1, n - rng.randint(1, 3))
        m = min(m, vmax)
        a = list(range(1, m + 1)) + [rng.randint(1, m) for _ in range(n - m)]
        rng.shuffle(a)
        return m, a
    if kind == "distinct":
        n = min(n, vmax - 1)
        m = rng.choice([n + 1, n + 2, BIG])
        a = rng.sample(range(1, min(m, vmax) + 1), n)
        return m, a
    if kind == "full":
        n = min(n, vmax)
        a = list(range(1, n + 1))
        rng.shuffle(a)
        return n, a
    if kind == "repeat":
        pool = [rng.randint(1, vmax) for _ in range(max(1, rng.randint(1, max(1, n // 3))))]
        return BIG, [rng.choice(pool) for _ in range(n)]
    m = max(1, rng.choice([1, 2, 3, n, 2 * n, BIG]))
    return m, [rng.randint(1, min(m, vmax)) for _ in range(n)]


tests = []
if mode == "small":
    for _ in range(t):
        n, m = rng.randint(1, 8), rng.randint(1, 8)
        kind = rng.choice(["rand", "rand", "allused", "distinct", "full"])
        if kind == "allused" and n >= 2:
            m = rng.randint(1, n - 1)
            a = list(range(1, m + 1)) + [rng.randint(1, m) for _ in range(n - m)]
            rng.shuffle(a)
        elif kind == "distinct" and m > n:
            a = rng.sample(range(1, m + 1), n)
        elif kind == "full":
            m = n
            a = rng.sample(range(1, n + 1), n)
        else:
            a = [rng.randint(1, m) for _ in range(n)]
        tests.append((m, a))
else:
    each = max(1, 200000 // t)
    if mode in ("distinct", "full"):
        each = min(each, 140000)  # n different designs need 6 digits each
    digits = min(10, max(1, LIMIT // (each * t) - 1))
    vmax = BIG if digits >= 10 else 10 ** digits - 1
    for _ in range(t):
        if mode == "mix":
            kind = rng.choice(["rand", "allused", "distinct", "repeat", "full", "one"])
            n = rng.randint(1, each)
        else:
            kind = mode
            n = each
        tests.append(make(kind, n, vmax))
lines = [str(t)]
for m, a in tests:
    lines.append(f"{len(a)} {m}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
