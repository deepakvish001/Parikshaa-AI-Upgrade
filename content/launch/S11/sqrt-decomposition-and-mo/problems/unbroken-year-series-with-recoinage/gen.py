import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q = A[1], A[2], A[3]
top = 100000


def one():
    if kind == "near":
        return rng.randint(1, 8)
    if kind == "end":
        return rng.randint(top - 6, top)
    if kind == "two":
        return rng.choice([1, 2, 4, top])
    if kind == "even":
        return 2 * rng.randint(1, 20)
    if kind == "span":
        return rng.randint(1, max(2, n))
    if kind == "gaps":
        return rng.randint(1, top // 3) * 3
    return rng.randint(1, top)


if kind in ("comb", "flip"):
    year = [2 * i + 1 for i in range(n)]
else:
    year = [one() for _ in range(n)]
print(n, q)
print(*year)
for i in range(q):
    if kind == "flip":
        change = i % 2 == 0
    elif kind == "comb":
        change = i % 3 == 0
    elif kind == "static":
        change = False
    else:
        change = rng.random() < 0.45
    if i == q - 1:
        change = False
    if change:
        if kind in ("comb", "flip"):
            at = rng.randint(1, n)
            print(1, at, rng.choice([2 * at, 2 * at - 1, 2 * at + 1]))
        else:
            print(1, rng.randint(1, n), one())
    else:
        if kind in ("comb", "flip"):
            a, b = rng.randint(1, n // 8 + 1), rng.randint(n - n // 8, n)
        elif kind == "static":
            a, b = rng.randint(1, n // 2 + 1), rng.randint(n // 2 + 1, n)
        else:
            a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
        print(2, min(a, b), max(a, b))
