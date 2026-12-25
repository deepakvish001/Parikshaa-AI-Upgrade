import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = A[3]
s = rng.randint(2, 8)
if kind == "one":
    s = 1
if kind in ("big", "long"):
    s = 8
if kind == "cycle":
    s = 7
    table = [[(x + 1) % 7, (x + 2) % 7, (x + 3) % 7] for x in range(s)]
elif kind == "perm":
    cols = []
    for c in range(3):
        p = list(range(s))
        rng.shuffle(p)
        cols.append(p)
    table = [[cols[c][x] for c in range(3)] for x in range(s)]
else:
    table = [[rng.randrange(s) for c in range(3)] for x in range(s)]
if kind == "big":
    table = [[(x + 1) % 8, x, (7 * x + 3) % 8] for x in range(8)]
if kind == "mono":
    border = rng.choice("RGB") * n
else:
    border = "".join(rng.choice("RGB") for _ in range(n))
print(n, q, s)
for row in table:
    print(*row)
print(border)
for i in range(q):
    if kind in ("long", "cycle", "big"):
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    if rng.random() < 0.5 and i != q - 1:
        print(1, l, r, "".join(rng.sample("RGB", 3)))
    else:
        print(2, l, r, rng.randrange(s))
