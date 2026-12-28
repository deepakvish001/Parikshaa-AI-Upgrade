import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, b, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    k = b if full else rng.randint(2, b)
    if kind == "even":
        m += m % 2
    if kind == "ties":
        late = [rng.choice([0, 0, 5, 30]) for _ in range(m)]
    elif kind == "split":
        late = [round(rng.gauss(rng.choice([-900, 900]), 20), 1) for _ in range(m)]
    else:
        late = [round(rng.uniform(-5, 90), 1) for _ in range(m)]
    level = rng.choice([1, 50, 80, 90, 95, 99, rng.randint(1, 99)])
    out += ["%d %d %d %d" % (m, k, rng.randint(0, 1000000), level), " ".join("%.1f" % x for x in late)]
print("\n".join(out))
