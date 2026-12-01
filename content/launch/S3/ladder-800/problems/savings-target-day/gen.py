# Args: seed t mode. Prints one test: t, then for each test a line "n s", a line with
# Diya's n amounts a_1..a_n and a line with Aarav's n amounts b_1..b_n.
# Modes:
#   small - n from 1 to 6, s from 1 to 8, amounts 1 to 5 (the brute checks it)
#   mix   - random n, s and amounts, every kind of answer
#   tie   - on the answer day both boxes hold exactly the same money (">" waits too long)
#   never - Diya never catches up (answer -1)
#   last  - Diya catches up exactly on day n
#   first - Diya catches up on day 1
#   one   - n = 1 in every test
#   big   - s and the amounts near their limits
# The sum of n over all tests stays at most 90000 (the input stays under 1 MiB; the limit is 10^5).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 90000
AMAX = 1000


def ok_pair(delta):
    # amounts a, b in 1..AMAX with b - a == delta
    lo, hi = max(1, 1 - delta), min(AMAX, AMAX - delta)
    a = rng.randint(lo, hi)
    return a, a + delta


def tie_case(n):
    # first catch-up on day k, with diya == aarav that day
    k = rng.randint(1, n)
    gap = rng.randint(1, 900)
    s = gap
    a, b = [], []
    for _ in range(k - 1):
        delta = rng.randint(max(1 - gap, -999), min(999 - gap, 999))
        x, y = ok_pair(delta)
        a.append(x); b.append(y)
        gap += delta
    x, y = ok_pair(-gap)
    a.append(x); b.append(y)
    for _ in range(n - k):
        a.append(rng.randint(1, AMAX)); b.append(rng.randint(1, AMAX))
    return s, a, b


def never_case(n):
    s = rng.randint(1, 10 ** 6)
    a = [rng.randint(1, AMAX) for _ in range(n)]
    b = [rng.randint(x, AMAX) if rng.random() < 0.5 else x for x in a]
    return s, a, b


def last_case(n):
    # behind on days 1..n-1 by a small gap, then a big day n
    s = rng.randint(1, 500)
    gap = s
    a, b = [], []
    for _ in range(n - 1):
        delta = rng.randint(max(1 - gap, -5), 5)
        if gap + delta > 990:
            delta = 0
        x, y = ok_pair(delta)
        a.append(x); b.append(y)
        gap += delta
    x, y = ok_pair(-gap - rng.randint(0, 1000 - gap - 1) if gap < 999 else -gap)
    a.append(x); b.append(y)
    return s, a, b


tests = []
left = BUDGET
for k in range(t):
    rest = t - k - 1
    each = max(1, (left - rest) // (rest + 1))
    if mode == "small":
        n = rng.randint(1, 6)
        s = rng.randint(1, 8)
        tests.append((s, [rng.randint(1, 5) for _ in range(n)], [rng.randint(1, 5) for _ in range(n)]))
        left -= n
        continue
    if mode == "one":
        n = 1
    elif mode == "mix":
        n = rng.randint(1, each)
    else:
        n = each
    left -= n
    if mode == "tie":
        tests.append(tie_case(n))
    elif mode == "never":
        tests.append(never_case(n))
    elif mode == "last":
        tests.append(last_case(n))
    elif mode == "first":
        s = rng.randint(1, 999)
        x, y = ok_pair(-s - rng.randint(0, 999 - s))
        tests.append((s, [x] + [rng.randint(1, AMAX) for _ in range(n - 1)], [y] + [rng.randint(1, AMAX) for _ in range(n - 1)]))
    elif mode == "big":
        s = rng.randint(10 ** 6 - 1000, 10 ** 6)
        tests.append((s, [rng.randint(990, AMAX) for _ in range(n)], [rng.randint(980, AMAX) for _ in range(n)]))
    else:  # mix, one
        kind = rng.choice(["tie", "never", "last", "first", "rand", "rand"])
        if kind == "tie":
            tests.append(tie_case(n))
        elif kind == "never":
            tests.append(never_case(n))
        elif kind == "last":
            tests.append(last_case(n))
        else:
            s = rng.randint(1, 3000)
            tests.append((s, [rng.randint(1, AMAX) for _ in range(n)], [rng.randint(1, AMAX) for _ in range(n)]))
lines = [str(t)]
for s, a, b in tests:
    lines.append(f"{len(a)} {s}")
    lines.append(" ".join(map(str, a)))
    lines.append(" ".join(map(str, b)))
print("\n".join(lines))
