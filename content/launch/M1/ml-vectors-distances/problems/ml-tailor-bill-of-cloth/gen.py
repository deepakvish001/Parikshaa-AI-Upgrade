import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "cancel") else rng.randint(1, n)
    metres, rates = [], []
    for i in range(m):
        if kind == "bought":
            x = rng.randint(1, 1000) / 100
        elif kind == "back":
            x = -rng.randint(1, 1000) / 100
        elif kind == "same":
            x = 2.5
        elif kind == "cancel":
            x = (1 if i % 2 == 0 else -1) * 100.0
        else:
            x = rng.randint(-10000, 10000) / 100
        metres.append(x)
        rates.append(rng.randint(0, 500000) / 100)
    out += [str(m), " ".join("%.2f" % x for x in metres), " ".join("%.2f" % x for x in rates)]
print("\n".join(out))
