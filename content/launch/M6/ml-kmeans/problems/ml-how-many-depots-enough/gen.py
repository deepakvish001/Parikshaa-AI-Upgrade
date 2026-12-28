import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, span, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    q = m if kind == "full" else rng.randint(1, m)
    if kind == "even":
        step = rng.randint(1, 100 // max(q, 1))
        ks = [step * (i + 1) for i in range(q)]
    else:
        ks = sorted(rng.sample(range(1, 101), q))
    if kind in ("curve", "full"):
        power = rng.choice([0.5, 1.0, 1.5])
        bills = [int(span / k ** power) for k in ks]
    else:
        bills = sorted((rng.randint(0, span) for _ in range(q)), reverse=True)
    if kind == "straight":
        slope = rng.randint(0, span // 100)
        bills = [slope * (100 - k) for k in ks]
    if kind == "above":
        bills = [span - (k * k * span) // 10000 for k in ks]
    if kind == "fault" and q > 1:
        i = rng.randrange(1, q)
        bills[i] = min(1000000, bills[i - 1] + rng.randint(0, 2))
    out += [str(q), " ".join(map(str, ks)), " ".join(map(str, bills))]
print("\n".join(out))
