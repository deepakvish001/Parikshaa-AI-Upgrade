import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    H, W = rng.randint(1, n), rng.randint(1, n)
    r, c = rng.randint(0, 3), rng.choice([0, 0, 5, rng.randint(0, 60)])
    if kind == "full":
        H, W, r, c = n, n - 100, 180, 12
    if kind == "deep":
        r = rng.randint(n // 3, n)
    if kind == "over":
        r = rng.choice([n, 3 * n, 1000])
    lit = rng.random() < 0.5
    rows = []
    for i in range(H):
        row = []
        for j in range(W):
            if kind == "tie":
                v = rng.choice([10, 20])
            elif kind == "mix":
                v = rng.randint(0, 255)
            else:
                far = j / W if lit else i / H
                v = 235 - 150 * far + rng.randint(-6, 6)
                if rng.random() < 0.12:
                    v -= 60
            row.append(min(255, max(0, int(v))))
        rows.append(row)
    if kind == "tie":
        c = rng.choice([0, 5])
    out.append("%d %d %d %d" % (H, W, r, c))
    out += [" ".join(map(str, x)) for x in rows]
print("\n".join(out))
