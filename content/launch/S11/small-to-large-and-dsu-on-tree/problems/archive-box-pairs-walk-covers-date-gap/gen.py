import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, mode = A[1], A[2], A[3]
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
else:
    P = [rng.randint(1, i - 1) for i in range(2, n + 1)]
depth = [0] * (n + 1)
for v in range(2, n + 1):
    depth[v] = depth[P[v - 2]] + 1
top = 10**5
if mode == "same":
    Y = [rng.randint(1, top)] * n
elif mode == "tiny":
    Y = [rng.randint(1, 3) for _ in range(n)]
elif mode == "small":
    Y = [rng.randint(1, 10) for _ in range(n)]
elif mode == "wide":
    Y = [rng.randint(1, top) for _ in range(n)]
elif mode == "ends":
    Y = [rng.choice([1, top]) for _ in range(n)]
elif mode == "depth":
    Y = [depth[v] + 1 for v in range(1, n + 1)]
elif mode == "rdepth":
    Y = [top - depth[v] for v in range(1, n + 1)]
elif mode == "near":
    Y = [max(1, min(top, depth[v] + 5 + rng.randint(-2, 2))) for v in range(1, n + 1)]
else:
    m = max(depth) + 1
    Y = [rng.randint(1, min(top, 2 * m)) for _ in range(n)]
print(n)
if n > 1:
    print(*P)
print(*Y)
