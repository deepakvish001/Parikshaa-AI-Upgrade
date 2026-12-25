import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, d, kind = A[0], A[1], A[2], A[3]
f = [1] * (d + 1)
while f[-1] < n:
    f.append(f[-1] + f[-1 - d])
if kind.startswith("full"):
    # the largest n that this number of questions can solve
    n = f[-1] if f[-1] <= 10**18 else f[-2]
if kind.startswith("over"):
    # one more than a smaller number of questions can solve
    n = f[-2] + 1 if len(f) > d + 1 else n
f = [1] * (d + 1)
while f[-1] < n:
    f.append(f[-1] + f[-1 - d])
q = len(f) - 1 if n > 1 else 0
x = 0
if kind.endswith("random"):
    x = rng.randint(1, n)
elif kind.endswith("first"):
    x = 1
elif kind.endswith("last"):
    x = n
elif kind.endswith("low"):
    x = rng.randint(1, max(1, n // 1000))
print(n, d, q, x)
