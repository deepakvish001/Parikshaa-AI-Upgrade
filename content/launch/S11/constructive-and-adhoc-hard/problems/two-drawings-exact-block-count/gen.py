import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def bounds(r, c):
    hs = set(r) | set(c)
    low = sum(h * max(r.count(h), c.count(h)) for h in hs)
    high = sum(min(x, y) for x in r for y in c)
    return low, high


def around(r, c):
    low, high = bounds(r, c)
    return max(0, rng.choice([low - 1, low, low, low + 1, rng.randint(low, max(low, high)), high - 1, high, high + 1]))


if kind == "all":
    n, m, top = A[2], A[3], A[4]

    def tuples(k):
        out = [[]]
        for _ in range(k):
            out = [t + [v] for t in out for v in range(top + 1)]
        return out

    pool = []
    for r in tuples(n):
        for c in tuples(m):
            if max(r) == max(c):
                low, high = bounds(r, c)
                for V in range(max(0, low - 1), high + 2):
                    pool.append((r, c, V))
            else:
                pool.append((r, c, sum(r)))
    cases = [pool[i] for i in range(A[5], len(pool), A[6])][:500]
elif kind == "small":
    for _ in range(A[2]):
        n, m, top = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
        g = [[rng.choice([0, top, rng.randint(0, top)]) for _ in range(m)] for _ in range(n)]
        r = [max(row) for row in g]
        c = [max(g[i][j] for i in range(n)) for j in range(m)]
        if rng.random() < 0.15:
            r[rng.randrange(n)] = rng.randint(0, top)
        cases.append((r, c, around(r, c)))
elif kind == "many":
    left = 90000
    while left > 0 and len(cases) < 500:
        n, m = rng.randint(1, 20), rng.randint(1, 20)
        if n * m > left:
            break
        left -= n * m
        top = rng.choice([1, 3, 1000000])
        g = [[rng.randint(0, top) if rng.random() < 0.3 else 0 for _ in range(m)] for _ in range(n)]
        r = [max(row) for row in g]
        c = [max(g[i][j] for i in range(n)) for j in range(m)]
        cases.append((r, c, around(r, c)))
elif kind == "big":
    n, m, style, where = A[2], A[3], A[4], A[5]
    if style == "distinct":
        r = rng.sample(range(1, 10**6), n)
        c = rng.sample(range(1, 10**6), m)
    elif style == "full":
        r = [10**6] * n
        c = [10**6] * m
    elif style == "few":
        r = [rng.choice([999999, 500000, 7]) for _ in range(n)]
        c = [rng.choice([999999, 500000, 7]) for _ in range(m)]
    else:
        r = [rng.randint(0, 10**6) for _ in range(n)]
        c = [rng.randint(0, 10**6) for _ in range(m)]
    top = max(max(r), max(c))
    r[rng.randrange(n)] = top
    c[rng.randrange(m)] = top
    low, high = bounds(r, c)
    V = {"low": low, "under": low - 1, "high": high, "over": high + 1, "mid": (low + high) // 2, "wrap": low + 2**32 + 5}[where]
    cases.append((r, c, max(0, min(V, 10**11))))
print(len(cases))
for r, c, V in cases:
    print(len(r), len(c), V)
    print(*r)
    print(*c)
