import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, H, kind = A[1], A[2], A[3]
pairs = [(x, y) for x in range(1, n + 1) for y in range(x + 1, n + 1)]
if kind == 1:
    hours, chosen = [1] * n, []
else:
    hours = arr(n, 1, H)
    chosen = rng.sample(pairs, rng.randint(0, len(pairs) // 3))
print(n, H, len(chosen))
print(*hours)
for x, y in chosen:
    print(x, y)
