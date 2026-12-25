import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
print(*[1000000 if kind == "full" else rng.randint(0, 3) for _ in range(n)])
jumps = []
for i in range(q):
    if kind == "huge":
        jumps.append(rng.choice([1000000000, -1000000000, 1, -1]))
    elif kind == "edges":
        jumps.append(rng.choice([n, -n, n - 1, 1 - n, 1, -1, 0]))
    elif kind == "walk":
        jumps.append(1 if (i // n) % 2 == 0 else -1)
    else:
        jumps.append(rng.randint(-n - 1, n + 1))
print(*jumps)
