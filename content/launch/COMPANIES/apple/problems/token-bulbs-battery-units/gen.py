import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


q, kind = A[1], A[2]
if kind == "small":
    bulbs = rng.randint(1, 6)
    cost = arr(bulbs, 0, rng.choice([1, 9, 100]))
    rows = []
    for _ in range(q):
        a = rng.choice([0, (1 << bulbs) - 1, rng.randrange(1 << bulbs)])
        t = rng.choice([0, 1, rng.randint(0, 200), (1 << bulbs), rng.randint(0, 40)])
        rows.append((a, t))
else:
    bulbs = 50 if kind != "few" else rng.randint(1, 4)
    top = (1 << bulbs) - 1
    most = 4 * 10**15
    cost = [100] * bulbs if kind == "max" else arr(bulbs, 0, 100)
    if kind == "high":
        cost = [0] * (bulbs - 3) + [100, 99, 98]
    rows = []
    for _ in range(q):
        if kind == "max":
            rows.append((top - rng.randint(0, 3), most - rng.randint(0, 3)))
        elif kind == "edge":
            p = 1 << rng.randint(0, 49)
            rows.append((p - 1, rng.choice([1, 2, p, p + 1])))
        else:
            rows.append((rng.randint(0, top), rng.randint(0, most)))
print(bulbs, len(rows))
print(*cost)
for r in rows:
    print(*r)
