import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, L, d, a, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
full = kind == "full"
for _ in range(t):
    m0 = n if full else rng.randint(1, n)
    LL = L if full else rng.randint(1, L)
    dd = d if full else rng.randint(1, d)
    aa = a if full else rng.randint(1, a)
    m = rng.randint(max(1, m0 // 2), m0)
    big = 1000 if full else (1 if kind == "ties" else 5)
    tag = rng.randint(0, 3) if not full else 6
    size = m0 * (LL / 2 + tag)
    budget = int(size * rng.choice([0.1, 0.3, 0.5, 0.8, 1.5]))
    if kind == "tight":
        budget = rng.randint(0, LL + tag)
    cap = rng.randint(1, 3) if kind != "tight" else m0
    books = max(1, m0 // 3)
    lo = 0 if kind == "below" else -big
    out.append("%d %d %d %d %d %d %d %d" % (m0, LL, dd, aa, m, min(budget, 20000), tag, cap))
    out.append(" ".join(str(rng.randint(lo, big)) for _ in range(aa * dd)))
    for _ in range(m0):
        c = rng.randint(1, LL)
        row = [rng.randint(0, 3 if kind == "ties" else 1000), rng.randint(1, books), c]
        real = [rng.randint(-big, -1 if kind == "below" else big) for _ in range(c * dd)]
        rest = [rng.randint(-big, big) for _ in range((LL - c) * dd)]
        out.append(" ".join(map(str, row + real + rest)))
print("\n".join(out))
