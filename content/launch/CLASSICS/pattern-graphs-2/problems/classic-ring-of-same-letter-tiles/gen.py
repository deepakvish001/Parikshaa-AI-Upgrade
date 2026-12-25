import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, w, kind = A[1], A[2], A[3]
g = [["a"] * w for _ in range(h)]
def comb():
    for r in range(h):
        for c in range(w):
            g[r][c] = "a" if r == 0 or c % 2 == 0 else "b"
    for r in range(1, h):
        for c in range(1, w, 2):
            g[r][c] = "bc"[r % 2]
def snake():
    for r in range(h):
        for c in range(w):
            if r % 2 == 0:
                g[r][c] = "a"
            else:
                end = w - 1 if r % 4 == 1 else 0
                g[r][c] = "a" if c == end else "bc"[(c + r // 2) % 2]
if kind == "two":
    g = [[rng.choice("ab") for _ in range(w)] for _ in range(h)]
elif kind == "three":
    g = [[rng.choice("abc") for _ in range(w)] for _ in range(h)]
elif kind == "many":
    g = [[rng.choice("abcdefghij") for _ in range(w)] for _ in range(h)]
elif kind == "same":
    pass
elif kind == "checker":
    g = [["ab"[(r + c) % 2] for c in range(w)] for r in range(h)]
elif kind == "comb":
    comb()
elif kind == "snake":
    snake()
elif kind == "comb_corner":
    comb()
    for r in (h - 2, h - 1):
        for c in (w - 2, w - 1):
            if r >= 0 and c >= 0:
                g[r][c] = "z"
elif kind in ("border", "broken"):
    g = [["b" if (r + c) % 2 else "c" for c in range(w)] for r in range(h)]
    for r in range(h):
        g[r][0] = g[r][w - 1] = "a"
    for c in range(w):
        g[0][c] = g[h - 1][c] = "a"
    if kind == "broken":
        g[h - 1][w // 2] = "d"
print(h, w)
for row in g:
    print("".join(row))
