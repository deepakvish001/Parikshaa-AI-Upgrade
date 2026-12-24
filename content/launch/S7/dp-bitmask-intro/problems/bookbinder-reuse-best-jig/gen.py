import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, percent = A[1], A[2], A[3]
take = arr(n, max(1, top // 2), top)
print(n)
print(*take)
for j in range(n):
    print(*[rng.randint(0, take[i]) if i != j and rng.randrange(100) < percent else 0 for i in range(n)])
