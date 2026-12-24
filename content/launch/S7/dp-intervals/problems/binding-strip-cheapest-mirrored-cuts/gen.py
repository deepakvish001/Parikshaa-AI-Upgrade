import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, top = A[1], A[2], A[3]
print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(n)))
if n > 1:
    print(*arr(n - 1, 1, top))
