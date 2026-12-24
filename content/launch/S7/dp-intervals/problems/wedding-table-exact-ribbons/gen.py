import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, fam, top = A[1], A[2], A[3], A[4]
print(n, k)
print("".join(rng.choice("abcdefghij"[:fam]) for _ in range(n)))
print(*arr(n, 1, top))
