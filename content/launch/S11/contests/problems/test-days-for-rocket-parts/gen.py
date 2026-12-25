import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, days, a, s, kind = A[1], A[2], A[3], A[4], A[5]
hi = A[6]
top = A[7]
cost = []
for i in range(n):
    if kind == "dip":
        row = [rng.randrange(top) if d % 2 == i % 2 else top for d in range(days)]
    elif kind == "pull":
        row = [top] * days
        row[0 if i % 2 else days - 1] = 0
    else:
        row = [rng.randrange(top + 1) for _ in range(days)]
    cost.append(row)
plan = [rng.randrange(days) for _ in range(n)]
rules, shares = [], []
def two():
    x, y = rng.sample(range(n), 2)
    return x, y
if n > 1:
    if kind == "chain":
        order = list(range(n))
        rng.shuffle(order)
        for k in range(min(a, n - 1)):
            rules.append((order[k], order[k + 1], 1 if k < days - 1 + top % 2 else 0))
    else:
        for _ in range(a):
            x, y = two()
            if kind == "impossible":
                rules.append((x, y, rng.randrange(1, days + 1)))
            elif kind == "equal":
                if plan[x] != plan[y]:
                    plan[y] = plan[x]
                rules.append((x, y, 0))
            else:
                if plan[x] > plan[y]:
                    x, y = y, x
                rules.append((x, y, rng.randrange(0, plan[y] - plan[x] + 1)))
    for _ in range(s):
        u, v = two()
        w = hi if kind in ("pull", "dip") and rng.randrange(2) else rng.randrange(hi + 1)
        shares.append((u, v, w))
print(n, days, len(rules), len(shares))
for row in cost:
    print(*row)
for x, y, g in rules:
    print(x + 1, y + 1, g)
for u, v, w in shares:
    print(u + 1, v + 1, w)
