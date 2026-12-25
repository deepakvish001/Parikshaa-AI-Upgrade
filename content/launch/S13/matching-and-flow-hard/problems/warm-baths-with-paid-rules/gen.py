import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, top, pay, kind = A[1:6]
a = arr(n, 0, top)
u, d = arr(n, 0, pay), arr(n, 0, pay)
rules = []


def rule(i, j, c, p):
    lim = max(1, top) if top > 50 else 2
    rules.append((i, j, max(-lim, min(lim, c)), p))


def pair():
    i = rng.randint(1, n)
    j = rng.randint(1, n - 1)
    return i, j + (j >= i)


if n > 1:
    for r in range(m):
        i, j = pair()
        c = rng.randint(-top, top)
        p = rng.randint(0, pay)
        if kind == "tied":
            # strong rules both ways on a line, weak rules on far pairs
            if r % 3 < 2:
                i = r // 3 % (n - 1) + 1
                j = i + 1
                if r % 3 == 1:
                    i, j = j, i
                c = rng.randint(0, max(1, top // 10))
                p = pay
            else:
                c, p = -rng.randint(0, top), rng.randint(pay // 2, pay)
        elif kind == "order":
            # bath i should be cooler than bath i + 1, but now it is the other way round
            if i > j:
                i, j = j, i
            c = -rng.randint(0, max(1, top // n))
        elif kind == "loop":
            # rules round a circle that can not all hold
            i = r % n + 1
            j = i % n + 1
            c = -rng.randint(0, max(1, top // 4))
        elif kind == "zero":
            c = 0
        elif kind == "cheap":
            p = rng.randint(0, max(1, pay // 5))
        elif kind == "dear":
            p = pay
        elif kind == "max":
            c, p = -top, pay
        rule(i, j, c, p)
if kind == "order":
    a.sort(reverse=True)
if kind in ("dear", "tied"):
    u = [x // 4 for x in u]
    d = [x // 4 for x in d]
if kind == "max":
    a = [top * (i % 2) for i in range(n)]
    u, d = [pay] * n, [pay] * n
print(n, len(rules))
for x in zip(a, u, d):
    print(*x)
for x in rules:
    print(*x)
