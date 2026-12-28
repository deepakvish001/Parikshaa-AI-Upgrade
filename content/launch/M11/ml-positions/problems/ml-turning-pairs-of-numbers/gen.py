import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def vectors(rows, d):
    return [" ".join("%.2f" % rng.uniform(-10, 10) for _ in range(d)) for _ in range(rows)]


for _ in range(t):
    m, s, d = rng.randint(1, n), rng.randint(1, n), 2 * rng.randint(1, 5)
    base, top = rng.choice([2, 10, 100, 10000]), 40
    if kind == "wide":
        d = 2 * rng.randint(6, 32)
    if kind == "big":
        m, s, d, base, top = n // 2, n, 64, 10000, 20000
    if kind == "many":
        m, s, d, top = 80, n, 32, 2000
    if kind == "far":
        d, top = 2 * rng.randint(2, 6), 20000
    if kind == "shift":
        d = 2 * rng.randint(2, 4)
        q, k = vectors(1, d)[0], vectors(1, d)[0]
        a, b, step = rng.randint(0, 9), rng.randint(0, 9), rng.randint(1, 900)
        out += ["3 3 %d %d" % (d, base)]
        out += ["%d %d %d" % (a, a + step, a + 2 * step), "%d %d %d" % (b, b + step, b + 2 * step)]
        out += [q] * 3 + [k] * 3
        continue
    out.append("%d %d %d %d" % (m, s, d, base))
    out.append(" ".join(str(rng.randint(0, top)) for _ in range(m)))
    out.append(" ".join(str(rng.randint(0, top)) for _ in range(s)))
    out += vectors(m + s, d)
print("\n".join(out))
