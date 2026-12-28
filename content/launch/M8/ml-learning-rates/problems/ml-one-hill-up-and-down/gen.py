import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "tiny":
        total = rng.randint(3, 6)
    elif kind == "long":
        total = rng.randint(10**8, 10**9)
    else:
        total = rng.randint(5, 400)
    peak = rng.randint(1, total - 2)
    if kind == "early":
        peak = 1
    if kind == "late":
        peak = total - 2
    m = q if kind in ("long", "full") else rng.randint(1, q)
    if kind == "full":
        total = 50000
        peak = rng.randint(10000, 25000)
    top = rng.choice([rng.randint(1, 100), rng.randint(100, 10000), rng.randint(1, 999) / 100])
    low = rng.randint(0, 90) / 100
    high = rng.randint(int(low * 100), 99) / 100
    near = [0, peak - 1, peak, peak + 1, total - 1, total - 2]
    asked = [rng.choice(near) if rng.random() < 0.4 else rng.randint(0, total - 1) for _ in range(m)]
    out.append("%s %d %d %d %d" % (top, total, peak, rng.randint(1, 100), rng.choice([1, 10, 100, 10000, rng.randint(1, 10000)])))
    out.append("%.2f %.2f %d" % (high, low, m))
    out.append(" ".join(map(str, asked)))
print("\n".join(out))
