import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, h, w, kind = A[:4]
g = [["."] * w for _ in range(h)]
def mark(r, c):
    g[r - 1][c - 1] = "#"
if kind in ("half", "few", "most"):
    p = {"half": 0.5, "few": 0.08, "most": 0.93}[kind]
    for r in range(1, h + 1):
        for c in range(1, w + 1):
            if rng.random() < p:
                mark(r, c)
elif kind == "full":
    g = [["#"] * w for _ in range(h)]
elif kind == "corner":
    mark(h, w)
elif kind == "powers":
    # only rows and columns with large powers of two
    for r in range(1, h + 1):
        for c in range(1, w + 1):
            if (r & -r) * 4 > h // 2 and (c & -c) * 4 > w // 2 and rng.random() < 0.7:
                mark(r, c)
elif kind == "mirror":
    # both sides of the diagonal are equal: the first player loses
    for r in range(1, h + 1):
        for c in range(1, w + 1):
            if r < c and c <= h and r <= w and rng.random() < 0.5:
                mark(r, c)
                if c <= h and r <= w:
                    mark(c, r)
elif kind == "nearmirror":
    for r in range(1, h + 1):
        for c in range(r + 1, w + 1):
            if c <= h and rng.random() < 0.5:
                mark(r, c)
                mark(c, r)
    r, c = rng.randint(1, h), rng.randint(1, w)
    g[r - 1][c - 1] = "#" if g[r - 1][c - 1] == "." else "."
elif kind == "lastrow":
    for c in range(1, w + 1):
        if rng.random() < 0.6:
            mark(h, c)
print(h, w)
for row in g:
    print("".join(row))
