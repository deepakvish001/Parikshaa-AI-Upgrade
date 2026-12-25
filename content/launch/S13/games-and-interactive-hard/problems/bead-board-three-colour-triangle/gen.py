import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[:3]
g = [["B"] * n for _ in range(n)]
if kind == "random":
    g = [[rng.choice("RGB") for _ in range(n)] for _ in range(n)]
elif kind == "fewblue":
    g = [[rng.choice("RG") if rng.random() < 0.97 else "B" for _ in range(n)] for _ in range(n)]
elif kind == "manyblue":
    g = [[rng.choice("RGB" + "B" * 12) for _ in range(n)] for _ in range(n)]
elif kind in ("comb", "sidecomb"):
    # one long red-green border that winds through the whole board
    for r in range(n):
        for c in range(n):
            if kind == "comb":
                g[r][c] = "R" if (r // 2 % 2 == 1 and c < n - 2) or c == 0 else "G"
            else:
                g[r][c] = "R" if (c // 2 % 2 == 0 and r < n - 3) or r == n - 2 and c < n - 1 else "G"
elif kind == "border":
    # red on the left, green on the right, one crooked border down to the last row
    at = rng.randint(1, n - 1)
    for r in range(n):
        for c in range(n):
            g[r][c] = "R" if c < at else "G"
        at = min(n - 1, max(1, at + rng.randint(-2, 2)))
elif kind == "blobs":
    k = max(2, n // 8)
    spots = [(rng.randint(0, n), rng.randint(0, n), rng.choice("RGB")) for _ in range(k)]
    if k > 30:
        spots = spots[:30]
    for r in range(n):
        for c in range(n):
            g[r][c] = min(spots, key=lambda s: (s[0] - r) ** 2 + (s[1] - c) ** 2)[2]
elif kind == "stripes":
    for r in range(n):
        for c in range(n):
            g[r][c] = "RBG"[(r + 2 * c) % 3]
elif kind == "allblue":
    pass
for c in range(n):
    if g[0][c] == "B":
        g[0][c] = "RG"[c * 2 >= n] if kind != "stripes" else "RG"[c % 2]
g[0][0], g[0][n - 1] = "R", "G"
cut = rng.randint(1, n - 1) if kind != "comb" else n - 1
for r in range(1, n):
    g[r][0] = "R" if r < cut else "B"
    if g[r][n - 1] == "R":
        g[r][n - 1] = "G" if kind in ("comb", "sidecomb", "border") else "B"
g[n - 1] = ["B"] * n
print(n)
for row in g:
    print("".join(row))
