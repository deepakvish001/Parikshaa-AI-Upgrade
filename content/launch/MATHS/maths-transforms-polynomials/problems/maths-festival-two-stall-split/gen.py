import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, d, kind = A[1], A[2], A[3]
n = 1 << k
def table():
    if kind == "zeros":
        return [0] * n
    if kind == "max":
        return [999] * n
    if kind == "bits":
        return [rng.randint(0, 1) for _ in range(n)]
    if kind == "sparse":
        return [rng.choice([0, 0, 0, 0, rng.randint(1, 999)]) for _ in range(n)]
    if kind == "large":
        return [rng.randint(900, 999) for _ in range(n)]
    if kind == "bysize":
        return [999 if bin(s).count("1") > k // 2 else rng.randint(0, 2) for s in range(n)]
    return [rng.randint(0, 999) for _ in range(n)]
print(k, d)
print(*table())
print(*table())
