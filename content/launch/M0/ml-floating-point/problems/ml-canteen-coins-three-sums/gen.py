import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "same") else rng.randint(1, n)
    if kind == "same":
        coins = [rng.choice([10, 110, 505, 1999])] * m
    elif kind in ("big", "full"):
        top = rng.choice([1, 5, 20])
        coins = [rng.randint(16777216, 90000000) * 100] + [rng.randint(1, top * 100) for _ in range(m - 1)]
    elif kind == "back":
        coins = [rng.choice([-1, 1]) * rng.choice([1, 10, 1000, 10 ** 6, 10 ** 8, 10 ** 9]) * rng.randint(1, 9) for _ in range(m)]
    elif kind == "ones":
        coins = [rng.choice([16777216, 33554432, 67108864]) * 100] + [rng.choice([100, 300, 500]) for _ in range(m - 1)]
    else:
        coins = [rng.randint(1, 10 ** rng.randint(1, 9)) for _ in range(m)]
    out += [str(m), " ".join("%s%d.%02d" % ("-" if c < 0 else "", abs(c) // 100, abs(c) % 100) for c in coins)]
print("\n".join(out))
