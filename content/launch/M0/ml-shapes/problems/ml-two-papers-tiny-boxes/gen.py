import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    a, b = [], []
    for _ in range(m):
        if kind == "low":
            x = rng.randint(0, 127)
            y = rng.randint(0, 127)
        elif kind == "border":
            x = rng.randint(54, 200)
            y = min(200, max(0, rng.randint(253, 258) - x))
        elif kind == "odd":
            x = 2 * rng.randint(0, 99) + 1
            y = 2 * rng.randint(0, 99) + 1
        elif kind == "high":
            x = rng.randint(130, 200)
            y = rng.randint(130, 200)
        else:
            x = rng.randint(0, 200)
            y = rng.randint(0, 200)
        a.append(x)
        b.append(y)
    out += [str(m), " ".join(map(str, a)), " ".join(map(str, b))]
print("\n".join(out))
