import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def nums(count, spread):
    return " ".join("%.2f" % max(-10, min(10, rng.gauss(0, spread))) for _ in range(count))


for _ in range(t):
    N, P, d = rng.randint(1, size), rng.randint(2, 6), rng.randint(1, 4)
    keep = rng.randint(1, N)
    if kind == "few":
        keep = max(1, N // 4)
    if kind == "full":
        N, P, d = rng.choice([(1250, 64, 16), (20000, 4, 8)])
        keep = N // 4
    if kind == "tie":
        noise = ["%.4f" % (rng.randint(0, 2) / 2) for _ in range(N)]
    else:
        noise = ["%.4f" % rng.random() for _ in range(N)]
    pixels = []
    for _ in range(N):
        base = rng.randint(0, 255)
        width = 0 if kind == "flat" and rng.random() < 0.5 else rng.choice([1, 5, 60])
        pixels += [max(0, min(255, base + rng.randint(-width, width))) for _ in range(P)]
    out += ["%d %d %d %d" % (N, P, keep, d), " ".join(noise), " ".join(map(str, pixels)), nums(keep * d, 2), nums(d, 1), nums(d * P, 1)]
print("\n".join(out))
