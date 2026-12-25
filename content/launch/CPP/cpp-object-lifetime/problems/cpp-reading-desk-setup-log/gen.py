import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, kmax, kind = A[1], A[2], A[3]
al = "abcdefghijklmnopqrstuvwxyz0123456789"
def name():
    if kind == "same":
        return "a"
    n = 6 if kind == "long" else rng.randint(1, 3)
    return "".join(rng.choice(al) for _ in range(n))
print(b)
for _ in range(b):
    k = kmax if kind in ("full", "long") else 1 if kind == "single" else rng.randint(1, kmax)
    print(k, *[name() for _ in range(k)])
