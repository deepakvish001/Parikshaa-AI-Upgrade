import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def snap(v):
    return max(-1000, min(1000, round(v * 16) / 16))


out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a, b, c = (n, k, d) if full else (rng.randint(1, n), rng.randint(1, k), rng.randint(1, d))
    if kind == "whole":
        centres = [[rng.randint(-3, 3) for _ in range(c)] for _ in range(b)]
        spread = [rng.choice([0.5, 1, 1.5]) for _ in range(b)]
        r = rng.choice([1, 2])
        x = [[rng.randint(-4, 4) for _ in range(c)] for _ in range(a)]
    else:
        centres = [[snap(rng.uniform(-20, 20)) for _ in range(c)] for _ in range(b)]
        spread = [snap(rng.uniform(0.25, 6)) for _ in range(b)]
        r = snap(rng.uniform(1, 3))
        used = rng.sample(range(b), rng.randint(1, b)) if kind != "collapse" else [rng.randrange(b)]
        if kind == "none":
            r = 0.0625
        x = []
        for _ in range(a):
            j = rng.choice(used)
            x.append([snap(rng.gauss(m, spread[j])) for m in centres[j]])
    out.append("%d %d %d %.4f" % (a, b, c, r))
    out += [" ".join("%.4f" % v for v in row) for row in centres]
    out.append(" ".join("%.4f" % v for v in spread))
    out += [" ".join("%.4f" % v for v in row) for row in x]
print("\n".join(out))
