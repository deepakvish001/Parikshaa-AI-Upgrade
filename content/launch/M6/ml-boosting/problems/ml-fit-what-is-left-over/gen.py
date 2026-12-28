import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, rounds, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    k = q if full else rng.randint(1, q)
    turns = rounds if full else rng.randint(0, rounds)
    rate = rng.choice([1, 0.5, 0.3, 0.1, 0.05]) if not full else 0.1
    top = 100000 if full else rng.choice([3, 10, 100])
    if kind == "flat":
        top = rng.choice([0, 1])
    x = [rng.randint(0, top) for _ in range(m)]
    if kind == "even":
        x = [2 * i for i in range(m)]
        rng.shuffle(x)
    if full:
        level = [rng.uniform(10, 90) for _ in range(12)]
        y = ["%.2f" % min(100, max(0, level[v * 11 // 100000] + rng.gauss(0, 4))) for v in x]
    elif kind == "even":
        half = [rng.randint(0, 5) for _ in range(m)]
        y = [str(half[min(v // 2, m - 1 - v // 2)]) for v in x]
    else:
        y = ["%.2f" % rng.uniform(0, 100) if kind == "mix" else str(rng.randint(0, 9)) for _ in range(m)]
    ask = [rng.randint(0, max(top, 2 * m if kind == "even" else 0)) for _ in range(k)]
    out += ["%d %d %d %s" % (m, k, turns, rate), " ".join(map(str, x)), " ".join(y), " ".join(map(str, ask))]
print("\n".join(out))
