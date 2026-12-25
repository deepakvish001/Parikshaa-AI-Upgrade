import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
pool = ["ravi", "meena", "raj", "a", "abcdefghij", "tara"]
nums = {"small": [1, 2, 3], "big": [500, -500, 1000000, -1000000, 128], "same": [1000]}.get(kind, [0, 7, 127, 128, -129, 5000])
if kind == "same":
    pool = ["ravi"]
names = [rng.choice(pool) for _ in range(n)]
numbers = [rng.choice(nums) for _ in range(n)]
print(n, q)
print(*names)
print(*numbers)
for _ in range(q):
    L = rng.randint(1, 2)
    if rng.random() < (0.8 if kind == "swaps" else 0.4):
        print("swap", L, rng.randint(1, n), rng.randint(1, n))
    else:
        print("count", L, rng.choice(pool + ["nobody"]) if L == 1 else rng.choice(nums + [99]))
