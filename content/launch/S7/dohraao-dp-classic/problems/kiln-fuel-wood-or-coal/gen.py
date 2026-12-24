import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, S, hi, mode = A[1], A[2], A[3], A[4]
print(n, S)
print(*arr(n, hi // 2 + 1 if mode else 1, hi))
print(*arr(n, 1, hi // 2 + 1 if mode else hi))
