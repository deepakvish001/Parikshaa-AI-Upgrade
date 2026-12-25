import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"
def grid_of(letters):
    return [[rng.choice(letters) for _ in range(c)] for _ in range(r)]
if kind == "same":
    g = [["a"] * c for _ in range(r)]
elif kind == "two":
    g = grid_of("ab")
elif kind == "three":
    g = grid_of("abc")
elif kind in ("planted", "mirrored"):
    g = grid_of(abc)
    side = min(r, c)
    k = rng.randint(max(1, side // 3), max(1, side // 2))
    i, j = rng.randint(0, r - k), rng.randint(0, c - k)
    part = [[g[i + x][j + y] for y in range(k)] for x in range(k)]
    x0, y0 = rng.randint(0, r - k), rng.randint(0, c - k)
    for x in range(k):
        for y in range(k):
            if kind == "planted":
                g[x0 + x][y0 + y] = part[k - 1 - x][k - 1 - y]
            else:
                g[x0 + x][y0 + y] = part[k - 1 - y][k - 1 - x]
elif kind == "whole":
    g = grid_of("abcd")
    for x in range(r):
        for y in range(c):
            if (x, y) > (r - 1 - x, c - 1 - y):
                g[x][y] = g[r - 1 - x][c - 1 - y]
elif kind == "stripes":
    a = [rng.choice("ab") for _ in range(r)]
    g = [[a[x]] * c for x in range(r)]
    g[rng.randrange(r)][rng.randrange(c)] = "c"
else:
    g = grid_of(abc)
print(r, c)
for row in g:
    print("".join(row))
