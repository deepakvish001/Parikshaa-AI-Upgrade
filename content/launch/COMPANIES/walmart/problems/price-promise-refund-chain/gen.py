import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
k = rng.randint(1, n)
top = 10**6
if kind == "random":
    p = arr(n, 1, 12)
elif kind == "wide":
    p = arr(n, 1, top)
elif kind == "shortk":
    k = rng.randint(1, 3)
    p = arr(n, 1, 6)
elif kind == "falling":
    k = rng.randint(1, 2)
    p = list(range(n, 0, -1))
elif kind == "stairs":
    k = rng.randint(2, 4)
    p = []
    cur = top
    while len(p) < n:
        cur -= rng.randint(1, 5)
        p.append(cur)
        p += [cur] * (k - 1) + [cur + 1] * rng.randint(0, 1)
    p = p[:n]
elif kind == "equal":
    p = [rng.randint(1, top)] * n
elif kind == "two":
    k = rng.randint(1, 4)
    p = [rng.choice([5, 7]) for _ in range(n)]
elif kind == "rising":
    k = n
    p = list(range(1, n + 1))
elif kind == "bigk":
    k = n
    p = [top] * n
    p[-1] = 1
elif kind == "saw":
    k = 7
    p = [top - 100 - i // 2 + (i % 2) * 50 for i in range(n)]
elif kind == "half":
    k = n // 2
    p = list(range(1000, 1000 + n))
print(n, k)
print(*p)
