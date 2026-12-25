import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
print(n, m)
if kind == "random":
    p = arr(n, 1, max(1, min(6, n)))
elif kind == "two":
    p = [rng.choice([1, 100000]) for _ in range(n)]
elif kind == "same":
    p = [77] * n
elif kind == "distinct":
    p = rng.sample(range(1, 100001), n)
elif kind == "periodic":
    block = arr(rng.randint(2, 5), 1, 4)
    p = [block[i % len(block)] for i in range(n)]
elif kind == "renamed":
    block = arr(rng.randint(3, 6), 1, 3)
    p = []
    k = 0
    while len(p) < n:
        k += 3
        p += [(v + k) % 100000 + 1 for v in block]
    p = p[:n]
elif kind == "nearly":
    p = [(i % 7) + 1 for i in range(n)]
    for _ in range(max(1, n // 200)):
        p[rng.randrange(n)] = rng.randint(1, 8)
else:
    p = arr(n, 1, max(1, n))
print(*p)
