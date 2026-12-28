import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    C = rng.choice([1, 3])
    H, W, H2, W2 = [rng.randint(1, n) for _ in range(4)]
    way = rng.choice(["near", "blend"])
    if kind == "full":
        C = 3
        H, W, H2, W2 = n, n - 21, n - 13, n - 1
    if kind == "wide":
        C = 1
        H, W, H2, W2 = n // 2, n, n, n // 2 + 7
    if kind == "half":
        k = rng.choice([2, 4])
        H2, W2 = rng.randint(1, n), rng.randint(1, n)
        H, W = H2 * k, W2 * rng.choice([2, 4])
        way = "near"
    if kind == "line":
        if rng.random() < 0.5:
            H = 1
        else:
            W = 1
    if kind == "grow":
        H2, W2 = H * rng.randint(1, 3) + rng.randint(0, 2), W * rng.randint(1, 3) + rng.randint(0, 2)
    out.append("%d %d %d %d %d %s" % (H, W, C, H2, W2, way))
    for _ in range(H):
        out.append(" ".join(str(rng.randint(0, 255)) for _ in range(W * C)))
print("\n".join(out))
