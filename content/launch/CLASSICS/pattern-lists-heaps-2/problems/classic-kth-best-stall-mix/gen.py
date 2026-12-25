import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**6
if kind == "random":
    values = arr(n, -20, 20)
elif kind == "large":
    values = arr(n, -top, top)
elif kind == "positive":
    values = arr(n, 1, top)
elif kind == "negative":
    values = arr(n, -top, -1)
elif kind == "equal":
    values = [rng.choice([-7, 7]) for _ in range(n)]
elif kind == "zeros":
    values = [rng.choice([0, 0, 0, 5, -5]) for _ in range(n)]
elif kind == "tiny":
    values = arr(n, -2, 2)
elif kind == "bigpositive":
    values = arr(n, top - 100, top)
elif kind == "bignegative":
    values = arr(n, -top, -top + 100)
elif kind == "onesmall":
    values = arr(n, top - 100, top)
    values[rng.randrange(n)] = 1
most = 5000 if n >= 13 else min(5000, 2**n)
where = A[3] if len(A) > 3 else "any"
if where == "first":
    k = 1
elif where == "last":
    k = most
else:
    k = rng.randint(1, most)
print(n, k)
print(*values)
