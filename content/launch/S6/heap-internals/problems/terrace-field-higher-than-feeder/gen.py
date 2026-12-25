import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
h = [0] * n
h[0] = 10**6
for i in range(1, n):
    h[i] = max(1, h[(i - 1) // 2] - rng.randint(0, 3))
if mode == "one" and n > 1:
    j = rng.randrange(1, n)
    h[j] = h[(j - 1) // 2] + 1
elif mode == "mix":
    h = arr(n, 1, 9)
print(n)
print(*h)
