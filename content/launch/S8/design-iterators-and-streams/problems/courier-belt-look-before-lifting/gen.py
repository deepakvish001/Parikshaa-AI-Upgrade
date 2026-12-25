import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q = A[1], A[2]
print(n, q)
if n > 0:
    print(*arr(n, 1, 10**9 if n > 100 else 50))
for _ in range(q):
    print(rng.choice(["peek", "next", "next", "has_next"]))
