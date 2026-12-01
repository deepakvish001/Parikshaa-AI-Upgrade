# Args: seed t mode. Prints one test: t, then for each student a line "n p" and a line
# with the n marks.
# Modes:
#   small - n from 1 to 6, p from 30 to 36, marks from 28 to 40 (ties with p are common)
#   early - long lists where the first failed mark comes very early (many marks after it)
#   pass  - every mark is at least p (answer 0), some equal to p
#   last  - only the last mark is below p
#   equal - many marks exactly equal to p
#   mix   - random students of every kind
#   one   - n = 1 for every student
#   max   - 1 student with n = 2 * 10^5
# The sum of n over all students stays at most 2 * 10^5.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 200000


def student(kind, n):
    p = rng.randint(1, 100)
    good = lambda: rng.randint(p, 100)
    bad = lambda: rng.randint(0, p - 1)
    if kind == "pass":
        return p, [p if rng.random() < 0.2 else good() for _ in range(n)]
    if kind == "last":
        return p, [good() for _ in range(n - 1)] + [bad()]
    if kind == "early":
        k = rng.randint(0, min(3, n - 1))
        m = [good() for _ in range(n)]
        m[k] = bad()
        for j in range(k + 1, n):
            if rng.random() < 0.5:
                m[j] = rng.randint(0, 100)
        return p, m
    if kind == "equal":
        m = [p if rng.random() < 0.6 else good() for _ in range(n)]
        if rng.random() < 0.5:
            m[rng.randrange(n)] = bad()
        return p, m
    # random
    return p, [rng.randint(max(0, p - 15), min(100, p + 15)) for _ in range(n)]


tests = []
left = BUDGET
for k in range(t):
    rest = t - k - 1
    each = max(1, (left - rest) // (rest + 1))
    if mode == "small":
        n = rng.randint(1, 6)
        p = rng.randint(30, 36)
        tests.append((p, [rng.randint(28, 40) for _ in range(n)]))
        continue
    if mode == "one":
        n = 1
    elif mode == "mix":
        n = rng.randint(1, max(1, min(each, 2 * each // 1)))
    else:
        n = each
    n = max(1, min(n, left - rest))
    left -= n
    kind = mode if mode in ("early", "pass", "last", "equal") else rng.choice(["early", "pass", "last", "equal", "rand"])
    tests.append(student(kind, n))
lines = [str(t)]
for p, m in tests:
    lines.append(f"{len(m)} {p}")
    lines.append(" ".join(map(str, m)))
print("\n".join(lines))
