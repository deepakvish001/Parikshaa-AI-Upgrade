import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    a = n if full else rng.randint(1, n)
    m = n if full else rng.randint(1, n)
    people = {"one": 1, "fullone": 1, "full": 3000}.get(kind, rng.randint(1, 4))
    top = 900000000 if full else rng.choice([6, 20, 100])
    slow = max(1, top // (4 if kind != "late" else 1))
    alive = rng.randint(0, top // 2) if kind != "forever" else 1000000000
    out.append("%d %d %d %.2f" % (a, m, alive, rng.choice([0, -1, 9999.99])))
    for _ in range(a):
        lag = 0 if kind == "now" else rng.randint(0, slow)
        out.append("%d %d %d %.2f" % (rng.randint(1, people), rng.randint(0, top), lag, rng.randint(-5000, 5000) / 100))
    for _ in range(m):
        out.append("%d %d" % (rng.randint(1, people + (0 if full else 1)), rng.randint(0, top + top // 10)))
print("\n".join(out))
