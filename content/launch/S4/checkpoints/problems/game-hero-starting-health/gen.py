import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, v, top = A[1], A[2], A[3]
kind = A[4] if len(A) > 4 else "mix"
print(n, rng.randint(1, top))
lo, hi = (-v, v) if kind == "mix" else ((-v, -1) if kind == "trap" else (1, v))
print(*arr(n, lo, hi))
