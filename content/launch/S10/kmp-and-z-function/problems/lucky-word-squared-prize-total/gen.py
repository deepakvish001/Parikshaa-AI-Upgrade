import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m, kind = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
def rand(size, use=letters):
    return "".join(rng.choice(use) for _ in range(size))
if kind == "rand":
    p = rand(m)
elif kind == "same":
    p = "a" * m
elif kind == "per":
    block = rand(rng.randint(1, max(1, min(4, m))))
    p = (block * m)[:m]
elif kind == "border":
    side = rand(rng.randint(1, max(1, m // 2)))
    p = (side + rand(max(0, m - 2 * len(side))) + side)[:m]
elif kind == "mixed":
    a, b = letters[0], letters[-1]
    half = max(1, m // 3)
    side = a * half + b + a * half
    p = (side + b * max(0, m - 2 * len(side)) + side)[:m]
else:
    p = (letters[0] * (m // 2) + letters[-1] + letters[0] * m)[:m]
print(n, k)
print(p)
