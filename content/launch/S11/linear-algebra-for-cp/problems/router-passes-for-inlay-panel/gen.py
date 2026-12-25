import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
g = [[0] * m for _ in range(n)]
if kind == "random":
    g = [[rng.randint(0, 1) for _ in range(m)] for _ in range(n)]
elif kind == "low":
    r = rng.randint(1, max(1, min(n, m) // 2))
    base = [arr(m, 0, 1) for _ in range(r)]
    for i in range(n):
        for b in base:
            if rng.random() < 0.5:
                g[i] = [x ^ y for x, y in zip(g[i], b)]
elif kind == "full":
    g = [[1] * m for _ in range(n)]
elif kind == "empty":
    pass
elif kind == "identity":
    for i in range(min(n, m)):
        g[i][i] = 1
elif kind == "stairs":
    g = [[1 if j <= i else 0 for j in range(m)] for i in range(n)]
elif kind == "twins":
    base = [arr(m, 0, 1) for _ in range(2)]
    g = [list(rng.choice(base)) for _ in range(n)]
elif kind == "hollow":
    g = [[1 if i != j else 0 for j in range(m)] for i in range(n)]
elif kind == "xor3":
    a = arr(m, 0, 1)
    b = arr(m, 0, 1)
    pool = [a, b, [x ^ y for x, y in zip(a, b)]]
    g = [list(pool[i % 3]) for i in range(n)]
print(n, m)
for row in g:
    print("".join(map(str, row)))
