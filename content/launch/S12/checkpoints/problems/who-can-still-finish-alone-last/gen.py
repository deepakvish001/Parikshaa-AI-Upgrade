import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, vmax, umode, kind = A[1], A[2], A[3], A[4]
if kind == "equal":
    v = [rng.randint(0, vmax)] * n
elif kind == "two":
    a, b = rng.randint(0, vmax), rng.randint(0, vmax)
    v = [rng.choice([a, b]) for _ in range(n)]
elif kind == "sorted":
    v = sorted(arr(n, 0, vmax))
elif kind == "reversed":
    v = sorted(arr(n, 0, vmax), reverse=True)
elif kind == "distinct":
    v = perm(n)
else:
    v = arr(n, 0, vmax)
s = sorted(v)
if umode == "zero":
    u = 0
elif umode == "huge":
    u = 10**14
elif umode == "edge":
    k = rng.randrange(n)
    x = s[k]
    low = [y for y in s if y <= x]
    u = max(0, len(low) * (x + 1) - sum(low) - 1 - rng.randint(0, 1))
    u = min(u, 10**14)
else:
    u = rng.randint(0, n * (vmax + 1) // 2 + 1)
    u = min(u, 10**14)
print(n, u)
print(*v)
