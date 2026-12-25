import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, k, kind = A[1], A[2], A[3]
line = list(range(1, n + 1))
if kind == "mixed":
    line = perm(n)
elif kind == "back":
    line = line[::-1]
elif kind == "spread":
    # child i sits in team i mod (n / k)
    line = [g + 1 + j * (n // k) for g in range(n // k) for j in range(k)]
print(n, k)
for i in range(0, n, k):
    print(*line[i:i + k])
