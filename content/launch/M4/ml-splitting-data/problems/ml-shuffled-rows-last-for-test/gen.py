import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    c = d if kind == "full" else rng.randint(1, d)
    percent = rng.randint(1, 99)
    if kind == "half":
        m = 2 * rng.randint(1, max(1, n // 2))
        percent = rng.choice([25, 75, 5, 15, 45])
    if kind == "ends":
        percent = rng.choice([1, 2, 98, 99])
    top = 3 if kind == "same" else 1000000
    out.append("%d %d %d" % (m, c, percent))
    out += [" ".join(str(rng.randint(-top, top)) for _ in range(c)) for _ in range(m)]
    order = list(range(m))
    if kind == "turn":
        k = rng.randint(1, m - 1)
        order = order[k:] + order[:k]
    elif kind != "still":
        rng.shuffle(order)
    out.append(" ".join(map(str, order)))
print("\n".join(out))
