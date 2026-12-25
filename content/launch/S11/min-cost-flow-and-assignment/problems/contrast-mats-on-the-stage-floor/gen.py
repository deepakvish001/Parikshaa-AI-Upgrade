import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


r, c, k, kind = A[1], A[2], A[3], A[4]
if kind == "full":
    k = r * c // 2
if kind == "over":
    k = r * c // 2 + 1
if k == 0:
    k = 1
if kind == "few":
    k = max(1, r * c // 5)
g = [arr(c, 0, 1000 if kind in ("random", "full", "few", "over") else 5) for i in range(r)]
if kind == "flat":
    g = [[7] * c for i in range(r)]
if kind == "two":
    g = [[rng.choice((0, 1000)) for j in range(c)] for i in range(r)]
if kind == "stripes":
    g = [[(j % 4 < 2) * 900 + rng.randint(0, 20) for j in range(c)] for i in range(r)]
if kind == "ridge":
    g = [[[0, 90, 180, 90][(i + j) % 4] + rng.randint(0, 40) for j in range(c)] for i in range(r)]
if kind == "board":
    g = [[1000 * ((i + j) % 2) for j in range(c)] for i in range(r)]
print(r, c, k)
for row in g:
    print(*row)
