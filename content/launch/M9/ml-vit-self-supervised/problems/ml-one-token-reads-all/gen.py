import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def nums(count, spread, places=2):
    return " ".join("%.*f" % (places, max(-50, min(50, rng.gauss(0, spread)))) for _ in range(count))


for _ in range(t):
    D, d = rng.randint(1, 6), rng.randint(1, 6)
    gh, gw = rng.randint(1, size), rng.randint(1, size)
    if kind == "full":
        gh, gw, D, d = rng.choice([(80, 125, 4, 7), (125, 80, 4, 5)])
    if kind == "wide":
        gh, gw, D, d = 25, 100, 16, 16
    N = gh * gw
    if kind == "own":
        # the class token is long and asks for its own direction
        D = rng.randint(2, 5)
        d = rng.randint(1, 5)
        cls = ["%.2f" % rng.uniform(25, 45)] + ["%.2f" % rng.uniform(-1, 1) for _ in range(D - 1)]
        eye = [[1.0 if j == 0 and i == 0 else rng.uniform(-0.2, 0.2) for j in range(d)] for i in range(D)]
        flat = " ".join("%.3f" % x for row in eye for x in row)
        out += ["%d %d %d %d" % (gh, gw, D, d), " ".join(cls), nums(N * D, 0.05, 3), nums((N + 1) * D, 0.05, 3), flat, flat, nums(D * d, 2)]
        continue
    spread = {"big": 8, "same": 0}.get(kind, 0.8)
    out += ["%d %d %d %d" % (gh, gw, D, d), nums(D, 1), nums(N * D, spread), nums((N + 1) * D, 0.5 if kind != "same" else 0)]
    w = 5 if kind == "big" else 0.7
    out += [nums(D * d, w), nums(D * d, w), nums(D * d, 3)]
print("\n".join(out))
