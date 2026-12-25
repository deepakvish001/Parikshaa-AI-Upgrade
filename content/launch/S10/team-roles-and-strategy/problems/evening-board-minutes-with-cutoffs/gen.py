import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]


def around(d, slack):
    order = list(range(len(d)))
    rng.shuffle(order)
    c = [0] * len(d)
    t = 0
    for i in order:
        t += d[i]
        c[i] = t + rng.randint(0, slack)
    return c


if kind == "mix":
    d = arr(n, 1, 9)
    c = around(d, 8)
elif kind == "tight":
    d = arr(n, 1, 9)
    c = around(d, 0)
elif kind == "any":
    d = arr(n, 1, 9)
    c = arr(n, 1, sum(d) + 3)
elif kind == "open":
    d = arr(n, 1, 9)
    c = [rng.choice([sum(d), rng.randint(9, sum(d) + 9)]) for _ in range(n)]
elif kind == "same":
    x = rng.randint(1, 4)
    d = [x] * n
    c = around(d, 1)
elif kind == "wide":
    d = arr(n, 1, 10**4)
    c = around(d, 50000)
elif kind == "free":
    d = arr(n, 9000, 10**4)
    c = [10**9] * n
elif kind == "bad":
    d = arr(n, 9000, 10**4)
    c = around(d, 0)
    first = c.index(min(c))
    c[first] -= 1
elif kind == "groups":
    d = arr(n, 1, 10**4)
    s = sum(d)
    c = [rng.choice([s // 2, s, s]) if x <= 3000 else s for x in d]
else:
    d = arr(n, 1, 10**4)
    c = around(d, 0)
print(n)
print(*d)
print(*c)
