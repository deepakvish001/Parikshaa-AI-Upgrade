import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m, hi, w, kind = A[1], A[2], A[3], A[4], A[5], A[6]
cost = [[rng.randint(0, hi) for _ in range(k)] for _ in range(n)]
pairs = []
if n > 1:
    for i in range(m):
        if kind == "path":
            u = 1 + i % (n - 1)
            v = u + 1
        elif kind == "star":
            u, v = 1, 2 + i % (n - 1)
        else:
            u, v = rng.sample(range(1, n + 1), 2)
        pairs.append((u, v, rng.randint(0, w)))
if kind == "ends":
    cost = [[rng.randint(0, 2) + (0 if t == (0 if i % 2 else k - 1) else hi - 2) for t in range(k)] for i in range(n)]
elif kind == "valley":
    cost = [[(0 if t in (0, k - 1) else hi) + rng.randint(0, 2) for t in range(k)] for i in range(n)]
elif kind == "full":
    cost = [[hi if t else hi - 1 for t in range(k)] for i in range(n)]
    pairs = [(u, v, w) for u, v, _ in pairs]
rng.shuffle(pairs)
print(n, k, len(pairs))
for row in cost:
    print(*row)
for p in pairs:
    print(*p)
