import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b, q, kind = A[1], A[2], A[3], A[4]
def bell():
    if kind == "tiny":
        return (rng.randint(1, 6), rng.randint(1, 4))
    if kind == "same":
        return (5, 3)
    if kind == "huge":
        return (rng.randint(10**8, 10**9), rng.randint(10**8, 10**9))
    if kind == "dense":
        return (rng.randint(1, 3), rng.randint(1, 2))
    return (rng.randint(1, 100), rng.randint(1, 60))
print(a, b, q)
for _ in range(a + b):
    print(*bell())
k = A[5]
for _ in range(q):
    print(rng.randint(1, 2), rng.randint(1, k) if kind != "huge" else k)
