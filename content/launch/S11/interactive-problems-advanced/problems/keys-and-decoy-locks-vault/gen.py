import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
pool = sorted(rng.sample(range(1, 10**9 + 1), m))
if kind == "tiny":
    pool = list(range(1, m + 1))
if kind == "top":
    pool = list(range(10**9 - m + 1, 10**9 + 1))
if kind == "bigdecoys":
    keys = pool[:n]
elif kind == "smalldecoys":
    keys = pool[m - n:]
else:
    keys = rng.sample(pool, n)
locks = pool[:]
rng.shuffle(locks)
if kind == "sorted":
    keys.sort()
    locks.sort()
elif kind == "reversed":
    keys.sort(reverse=True)
    locks.sort(reverse=True)
elif kind == "sortedkeys":
    keys.sort()
else:
    rng.shuffle(keys)
print(n, m)
print(*keys)
print(*locks)
