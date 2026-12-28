import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "tie":
        s, b = rng.randint(-1, 1), rng.randint(5, 8)
        x = [rng.randint(1, 3) for _ in range(m)]
        y = [s * v + b + rng.choice([-2, 0, 2]) for v in x]
    elif kind == "below":
        s, b = rng.randint(4, 16) / 4, rng.randint(0, 1000) / 4
        x = [rng.randint(1, 200) for _ in range(m)]
        y = [min(1000, max(0, int(s * v + b) - rng.randint(0, 60))) for v in x]
    else:
        s, b = rng.randint(-40, 40) / 4, rng.randint(-2000, 2000) / 4
        x = [rng.randint(1, 200) for _ in range(m)]
        y = [rng.randint(0, 1000) for _ in range(m)]
    out += ["%d %.2f %.2f" % (m, s, b), " ".join(map(str, x)), " ".join(map(str, y))]
print("\n".join(out))
