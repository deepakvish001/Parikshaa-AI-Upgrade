import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[1]


def notes(p):
    side = [0] + p + [0]
    return [max(side[i], side[i + 2]) for i in range(len(p))]


def shape(n, style):
    if style == "up":
        return list(range(1, n + 1))
    if style == "down":
        return list(range(n, 0, -1))
    if style in ("zig", "zag"):
        p = []
        lo, hi = 1, n
        while lo <= hi:
            p.append(lo)
            lo += 1
            if lo <= hi:
                p.append(hi)
                hi -= 1
        return p if style == "zig" else p[::-1]
    return perm(n)


def spoil(b, n):
    b = b[:]
    how = rng.randrange(3)
    if how == 0:
        b[rng.randrange(n)] = rng.randint(1, n)
    elif how == 1:
        i, j = rng.randrange(n), rng.randrange(n)
        b[i], b[j] = b[j], b[i]
    else:
        i = rng.randrange(n)
        b[i] = max(1, min(n, b[i] + rng.choice([-1, 1])))
    return b


cases = []
if kind == "all":
    n, start, step = A[2], A[3], A[4]
    for code in range(start, n**n, step):
        cases.append([code // n**i % n + 1 for i in range(n)])
        if len(cases) == 600:
            break
elif kind == "small":
    for _ in range(A[2]):
        n = rng.randint(2, 7)
        b = notes(perm(n))
        r = rng.random()
        if r < 0.45:
            b = spoil(b, n)
        elif r < 0.5:
            b = [rng.randint(1, n) for _ in range(n)]
        cases.append(b)
elif kind == "many":
    left = 10**5
    while left > 1 and len(cases) < 1000:
        n = max(2, min(left, rng.randint(2, A[2])))
        b = notes(shape(n, rng.choice(["up", "down", "zig", "zag", "random", "random"])))
        if rng.random() < 0.3:
            b = spoil(b, n)
        cases.append(b)
        left -= n
elif kind == "one":
    n, style, broken = A[2], A[3], A[4]
    if style == "same":
        b = [n] * n
    else:
        b = notes(shape(n, style))
    if broken == "tail":
        b[-1] = b[-2] = 1
    elif broken == "low":
        b[n // 2] = 1
        b[n // 2 + 2] = 1
    elif broken == "spoil":
        b = spoil(b, n)
    cases = [b]
print(len(cases))
for b in cases:
    print(len(b))
    print(*b)
