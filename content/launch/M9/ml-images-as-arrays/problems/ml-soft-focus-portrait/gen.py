import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    H, W = rng.randint(1, n), rng.randint(1, n)
    sigma = rng.randint(3, 15) / 10
    s = rng.choice([1, 1, 0.5, rng.randint(0, 100) / 100])
    if kind == "full":
        H, W, sigma = n, n - 57, 10
    if kind == "tiny":
        H, W, sigma = rng.randint(1, 3), rng.randint(1, 4), rng.randint(15, 30) / 10
    if kind == "sharp":
        sigma = rng.randint(3, 6) / 10
    if kind == "wide":
        sigma = rng.randint(40, 100) / 10
    out.append("%d %d %.1f %.2f" % (H, W, sigma, s))
    for _ in range(H):
        out.append(" ".join(str(rng.choice([0, 255]) if kind == "sharp" else rng.randint(0, 255)) for _ in range(W)))
print("\n".join(out))
