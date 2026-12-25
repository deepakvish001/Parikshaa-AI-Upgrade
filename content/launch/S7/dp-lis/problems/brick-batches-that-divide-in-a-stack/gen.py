import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
print(n)
if kind == "up":
    print(*range(1, n + 1))
elif kind == "friendly":
    base = [d for d in range(1, top + 1) if 720 % d == 0 or d % 12 == 0]
    print(*[rng.choice(base) for _ in range(n)])
else:
    print(*arr(n, 1, top))
