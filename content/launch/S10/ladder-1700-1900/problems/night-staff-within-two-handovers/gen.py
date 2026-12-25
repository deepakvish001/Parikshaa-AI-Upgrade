import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
if kind in ("chain", "path"):
    nx = [max(i - 1, 1) for i in range(1, n + 1)]
elif kind == "ring":
    nx = [i % n + 1 for i in range(1, n + 1)]
elif kind == "star":
    nx = [1] * n
elif kind == "pairs":
    nx = [min(n, i + 1) if i % 2 else i - 1 for i in range(1, n + 1)]
elif kind == "brush":
    h = max(1, n // 2)
    nx = [i % h + 1 for i in range(1, h + 1)] + [i - h for i in range(h + 1, n + 1)]
elif kind == "self":
    nx = [rng.randint(1, i) for i in range(1, n + 1)]
elif kind == "loops":
    s = rng.randint(2, 7)
    nx = [(i + 1 if (i + 1) % s and i + 1 < n else i - i % s) + 1 for i in range(n)]
else:
    nx = [rng.randint(1, n) for _ in range(n)]
big = 10**9 if kind in ("chain", "ring") else rng.choice([1, 9, 10**9])
low = big // 2 if kind in ("chain", "ring") else 0
name = list(range(1, n + 1))
rng.shuffle(name)
out, cost = [0] * n, [0] * n
for i in range(n):
    out[name[i] - 1] = name[nx[i] - 1]
    cost[name[i] - 1] = rng.randint(low, big)
print(n)
print(*out)
print(*cost)
