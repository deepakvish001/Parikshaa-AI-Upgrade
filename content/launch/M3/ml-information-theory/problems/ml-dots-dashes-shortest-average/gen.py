import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "flat", "steep") else rng.randint(1, n)
    if kind == "ties":
        c = [rng.randint(1, 3) for _ in range(m)]
    elif kind == "powers":
        c = [2 ** rng.randint(0, 6) for _ in range(m)]
    elif kind == "near":
        base = rng.randint(5, 40)
        c = [base + rng.randint(0, 6) for _ in range(m)]
    elif kind == "grow":
        c = [1, 1]
        while len(c) < m:
            c.append(c[-1] + c[-2] + rng.randint(-1, 1) if len(c) > 4 else c[-1] + c[-2])
        c = [max(1, x) for x in c[:m]]
        rng.shuffle(c)
    elif kind == "steep":
        c = [max(1, int(1000000 / (i + 1) ** 1.3)) for i in range(m)]
        rng.shuffle(c)
    elif kind == "flat":
        c = [rng.randint(500000, 1000000) for _ in range(m)]
    else:
        c = [rng.randint(1, rng.choice([5, 60, 1000000])) for _ in range(m)]
    out += [str(m), " ".join(map(str, c))]
print("\n".join(out))
