import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, hi = A[1], A[2], A[3]
rows = []
if kind == "random":
    rows = [[rng.randint(1, hi) for _ in range(3)] for _ in range(n)]
elif kind == "same":
    one = [rng.randint(1, hi) for _ in range(3)]
    rows = [list(one) for _ in range(n)]
elif kind == "distinct":
    cols = [rng.sample(range(1, 10**6 + 1), n) for _ in range(3)]
    rows = [[cols[0][i], cols[1][i], cols[2][i]] for i in range(n)]
elif kind == "fewtriples":
    base = [[rng.randint(1, hi) for _ in range(3)] for _ in range(4)]
    rows = [list(rng.choice(base)) for _ in range(n)]
elif kind == "oneshared":
    col = rng.randrange(3)
    for _ in range(n):
        r = [rng.randint(1, hi) for _ in range(3)]
        r[col] = hi
        rows.append(r)
elif kind == "collide":
    # many different triples with the same value of (p*1000+t)*1000+s
    for _ in range(n):
        total = 5000000 + rng.randint(0, hi)
        a = rng.randint(1, 4)
        rest = total - a * 1000000
        b = rng.randint(1, min(999, rest // 1000))
        c = rest - b * 1000
        rows.append([a, b, min(c, 10**6)])
elif kind == "swapped":
    for _ in range(n):
        a, b = rng.randint(1, hi), rng.randint(1, hi)
        rows.append(rng.choice([[a, b, a], [b, a, b], [a, a, b]]))
elif kind == "big":
    rows = [[10**6 - rng.randint(0, hi) for _ in range(3)] for _ in range(n)]
print(n)
for r in rows:
    print(*r)
