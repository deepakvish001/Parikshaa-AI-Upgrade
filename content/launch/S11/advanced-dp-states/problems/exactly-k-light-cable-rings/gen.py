import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
h, w = A[1], A[2]
g = [["."] * w for _ in range(h)]
def block(r, c):
    g[r][c] = "#"
if kind == "holes":
    for _ in range(rng.randint(1, max(1, h * w // 8))):
        block(rng.randrange(h), rng.randrange(w))
elif kind == "pairs":
    # block whole 2x2 squares so that coverings still exist
    for r in range(0, h - 1, 2):
        for c in range(0, w - 1, 2):
            if rng.random() < 0.25:
                for a, b in ((0, 0), (0, 1), (1, 0), (1, 1)):
                    block(r + a, c + b)
elif kind == "frame":
    for r in range(1, h - 1):
        for c in range(1, w - 1):
            if r in (2, h - 3) or c in (2, w - 3):
                continue
            if rng.random() < 0.05:
                block(r, c)
elif kind == "centre":
    for r in range(h // 2 - 1, h // 2 + 1):
        for c in range(w // 2 - 1, w // 2 + 1):
            block(r, c)
elif kind == "all":
    g = [["#"] * w for _ in range(h)]
elif kind == "odd":
    block(0, 0)
free = sum(row.count(".") for row in g)
most = max(1, free // 4)
if h * w <= 36:
    k = rng.randint(1, min(3, most))
else:
    k = rng.randint(2, max(2, min(30, most // 2)))
if len(A) > 4:
    k = A[4]
print(h, w, k)
for row in g:
    print("".join(row))
