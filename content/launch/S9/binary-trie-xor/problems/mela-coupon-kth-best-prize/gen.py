import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = (1 << 30) - 1
if kind == "small":
    c = arr(n, 0, 15)
    xs = arr(q, 0, 15)
elif kind == "tiny":
    c = arr(n, 0, 1)
    xs = arr(q, 0, 1)
elif kind == "equal":
    c = [rng.choice([0, top, 777])] * n
    xs = arr(q, 0, top)
elif kind == "high":
    c = [(rng.randrange(4) << 28) + rng.randrange(3) for _ in range(n)]
    xs = [rng.randrange(4) << 28 for _ in range(q)]
elif kind == "dups":
    pool = arr(3, 0, top)
    c = [rng.choice(pool) for _ in range(n)]
    xs = arr(q, 0, top)
else:
    c = arr(n, 0, top)
    xs = arr(q, 0, top)
print(n, q)
print(*c)
for x in xs:
    if kind == "first":
        k = 1
    elif kind == "last":
        k = n
    elif kind == "deep":
        k = rng.randint(max(1, n // 2), n)
    else:
        k = rng.randint(1, n)
    print(x, k)
