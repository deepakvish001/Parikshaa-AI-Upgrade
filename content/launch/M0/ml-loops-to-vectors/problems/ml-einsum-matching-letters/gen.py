import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]


def price():
    return "%g" % (rng.randint(0, 6 if kind == "tiny" else 1000) / 2)


def count(hi=100):
    return str(rng.randint(0, 3 if kind == "tiny" else hi))


out = [str(t)]
for _ in range(t):
    n, k, r, c = [rng.randint(1, top) for _ in range(4)]
    if kind == "square":
        n = k = r = c = top
    if kind == "wide":
        n, k, r, c = 25, 2000, 25, 2000
    if kind == "tall":
        n, k, r, c = 2000, 25, 2000, 25
    out.append("%d %d %d %d" % (n, k, r, c))
    out.append(" ".join(price() for _ in range(n)))
    out.append(" ".join(count() for _ in range(n)))
    out.append(" ".join(count() for _ in range(k)))
    out += [" ".join(price() for _ in range(c)) for _ in range(r)]
    out += [" ".join(count() for _ in range(c)) for _ in range(r)]
print("\n".join(out))
