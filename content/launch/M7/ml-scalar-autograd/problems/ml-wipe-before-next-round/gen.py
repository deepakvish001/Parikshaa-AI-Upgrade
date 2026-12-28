import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "late") else rng.randint(1, n)
    rate = rng.choice([0.001, 0.01, 0.02, 0.05])
    if kind == "full":
        rate = 0.01
    start = [round(rng.uniform(-2, 2), 2) for _ in range(4)]
    if kind == "each":
        every = [1, 1, 1, 1]
    elif kind == "late":
        every = [rng.choice([0, m, m + 1, max(1, m - 1), max(1, m // 2)]) for _ in range(4)]
        rate = 0.001
    elif kind == "still":
        every = [rng.choice([0, 0, 1, 2]) for _ in range(4)]
    else:
        every = [rng.randint(0, 5) for _ in range(4)]
    out += ["%d %s" % (m, rate), " ".join(map(str, start)), " ".join(map(str, every))]
    for _ in range(m):
        x = round(rng.uniform(-3, 3), 2)
        y = round(max(-3, min(3, 1.5 * (1 if x > 0.4 else -1) + rng.gauss(0.3, 0.4))), 2)
        out.append("%s %s" % (x, y))
print("\n".join(out))
