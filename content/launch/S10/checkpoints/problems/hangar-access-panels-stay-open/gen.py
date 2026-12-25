import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
print(n, m)
top = 10**4
if kind == "heavy":
    d = [rng.randint(top - 3, top) for _ in range(n)]
elif kind == "equal":
    d = [rng.randint(1, 5)] * n
else:
    d = arr(n, 1, 9 if kind in ("pairs", "mixed", "chain") else top)
print(*d)
for j in range(m):
    w = rng.randint(top - 3, top) if kind == "heavy" else rng.randint(1, 9 if rng.random() < 0.8 else 60)
    if kind == "pairs":
        ids = rng.sample(range(n), min(n, 2))
    elif kind == "chain":
        a = rng.randrange(n)
        ids = [a, (a + 1) % n] if n > 1 else [0]
    elif kind == "single":
        ids = [rng.randrange(n)]
    elif kind == "full" or kind == "heavy":
        ids = rng.sample(range(n), rng.randint(max(1, n // 3), n))
    else:
        ids = rng.sample(range(n), rng.randint(1, min(n, 4)))
    print(w, len(ids), *[x + 1 for x in ids])
