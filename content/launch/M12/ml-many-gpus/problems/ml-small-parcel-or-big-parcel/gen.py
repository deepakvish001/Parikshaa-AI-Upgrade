import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, m, kind = A
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    count = m if full else rng.randint(1, m)
    if kind == "power":
        kk = min(k, 2 ** rng.randint(0, 13) + rng.choice([-1, 0, 1]))
        kk = max(1, kk)
    elif kind == "full":
        kk = rng.randint(k // 2, k)
    else:
        kk = rng.randint(1, k)
    a, B = rng.randint(1, 1000) / 100, rng.randint(50, 10000) / 100
    c = 0 if kind == "free" else rng.randint(0, 1000) / 1000
    top = 10000 if full or kind == "power" else 50
    out.append("%d %d %.2f %.2f %.3f" % (kk, count, a, B, c))
    out.append(" ".join("%.2f" % (rng.randint(0, top * 100) / 100) for _ in range(count)))
print("\n".join(out))
