import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, total, kind = A[1], A[2], A[3]
sizes = [1] * n
for _ in range(total - n):
    sizes[rng.randrange(n)] += 1
if kind == "one_big":
    sizes = [1] * (n - 1) + [total - n + 1]
lines_ = []
pool = rng.sample(range(1, 10**9 + 1), total)
for i, m in enumerate(sizes):
    if kind == "split":
        w = [rng.randint(1, 10**6)] + [rng.randint(10**8, 10**9) for _ in range(m - 1)]
    elif kind == "few":
        w = [rng.randint(1, 4) for _ in range(m)]
    elif kind == "equal":
        w = [10**9] * m
    elif kind == "distinct":
        w = [pool.pop() for _ in range(m)]
    elif kind == "apart":
        w = [i * 100 + rng.randint(1, 100) for _ in range(m)]
    elif kind == "large":
        w = [10**9 - rng.randint(0, 3) for _ in range(m)]
    else:
        w = [rng.randint(1, 10**9) for _ in range(m)]
    lines_.append(w)
print(n)
for w in lines_:
    print(len(w), *w)
