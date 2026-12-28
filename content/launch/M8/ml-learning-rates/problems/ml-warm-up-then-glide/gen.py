import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    q = n if kind == "full" else rng.randint(1, n)
    last = rng.randint(5 * 10 ** 8, 10 ** 9) if kind == "full" else rng.choice([rng.randint(1, 9), rng.randint(10, 500)])
    warm = rng.randint(0, last - 1)
    if kind == "cold":
        warm = 0
    if kind == "late":
        warm = last - 1
    if kind == "full":
        warm = last // rng.randint(3, 20)
    base = rng.uniform(0.05, 5)
    floor = rng.choice([0, base, rng.uniform(0, base)])
    base, floor = round(base, 4), min(round(floor, 4), round(base, 4))
    top = 2 * last if kind != "inside" else last
    special = [0, warm, max(warm - 1, 0), last, last - 1]
    steps = [rng.choice(special) if rng.random() < 0.3 else rng.randint(0, top) for _ in range(q)]
    out += ["%d %.4f %.4f %d %d" % (q, base, floor, warm, last), " ".join(map(str, steps))]
print("\n".join(out))
