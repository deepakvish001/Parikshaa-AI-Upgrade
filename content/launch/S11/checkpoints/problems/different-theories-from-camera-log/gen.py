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


kind, n, top = A[1], A[2], A[3]
if kind == "same":
    log = [rng.randint(1, top)] * n
elif kind == "two":
    a, b = rng.sample(range(1, top + 1), 2)
    log = [rng.choice([a, b]) for _ in range(n)]
elif kind == "alternate":
    log = [1 + i % 2 for i in range(n)]
elif kind == "runs":
    log = []
    while len(log) < n:
        log += [rng.randint(1, top)] * rng.randint(1, max(1, n // 8))
    log = log[:n]
elif kind == "cycle":
    log = [1 + i % top for i in range(n)]
elif kind == "distinct":
    log = perm(n)
else:
    log = arr(n, 1, top)
print(n)
print(*log)
