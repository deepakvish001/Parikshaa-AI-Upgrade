import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "path":
    P = list(range(1, n))
elif kind == "star":
    P = [1] * (n - 1)
elif kind == "binary":
    P = [i // 2 for i in range(2, n + 1)]
elif kind == "broom":
    h = max(1, n // 2)
    P = [i - 1 if i <= h else h for i in range(2, n + 1)]
elif kind == "comb":
    h = max(1, n // 2)
    P = [i - 1 if i <= h else i - h for i in range(2, n + 1)]
elif kind == "deep":
    P = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
elif kind == "two":
    P = [max(1, i - 2) for i in range(2, n + 1)]
else:
    P = [rng.randint(1, i - 1) for i in range(2, n + 1)]
mode = A[3]
big = 10**6
depth = [0] * (n + 1)
for v in range(2, n + 1):
    depth[v] = depth[P[v - 2]] + 1
if mode == "tiny":
    V = [rng.randint(-1, 1) for _ in range(n)]
elif mode == "rand":
    V = [rng.randint(-big, big) for _ in range(n)]
elif mode == "up":
    V = [big] * n
elif mode == "down":
    V = [-rng.randint(0, big) for _ in range(n)]
elif mode == "zero":
    V = [0] * n
elif mode == "wave":
    step = rng.randint(1, 5)
    V = [(1 if (depth[v] // step) % 2 else -1) * rng.randint(1, 9) for v in range(1, n + 1)]
elif mode == "deepgold":
    last = max(depth)
    V = [big if depth[v] == last else -rng.randint(0, 3) for v in range(1, n + 1)]
else:
    V = [rng.randint(-9, 12) for _ in range(n)]
print(n)
if n > 1:
    print(*P)
print(*V)
