import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rolls = rng.sample(range(1, 100001 if kind in ("mix", "big") else 2 * n + 5), n)
if kind == "up":
    rolls.sort()
if kind == "down":
    rolls.sort(reverse=True)
print(n)
for i, r in enumerate(rolls):
    if kind in ("tie", "down", "up"):
        m, a = rng.choice([50, 60]), rng.choice([0, 1])
    elif kind == "equal":
        m, a = 100, 5
    elif kind == "sorted":
        m, a = min(500, i // 2), 3
    elif kind == "big":
        m, a = rng.randint(499, 500), rng.randint(198, 200)
    else:
        m, a = rng.randint(0, 500), rng.randint(0, 200)
    print(r, m, a)
